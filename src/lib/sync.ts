/* ─────────────────────────────────────────────────────────────────────────────
   Sincronización con Firestore (users/{uid} = { progress, updatedAt })

   Estrategia "local-first":
   • El progreso vive en localStorage (zustand persist) y la app siempre funciona.
   • Con Firebase configurado: Auth anónimo automático → cada dispositivo tiene su
     uid; el progreso se sube con debounce tras cada cambio y se adopta el remoto
     solo si es más reciente que el local.
   • "Guardar en la nube" (Perfil) enlaza email/contraseña al uid anónimo para
     recuperar el progreso en otro dispositivo sin perder nada.
   ───────────────────────────────────────────────────────────────────────────── */

import { firebaseEnabled, loadFirebase } from './firebase'
import { progressData, useProgress } from '../stores/useProgress'
import { useAuth } from '../stores/useAuth'
import type { ProgressState } from '../types/progress'

const PUSH_DEBOUNCE_MS = 3000

let uid: string | null = null
let pushTimer: ReturnType<typeof setTimeout> | null = null
/** El próximo inicio de sesión explícito debe priorizar la nube (recuperación de cuenta) */
let cloudPreferred = false

/** Clave sessionStorage para que el flag sobreviva al login por REDIRECT (recarga total) */
const CLOUD_FLAG = 'cv-cloud-preferred'

/** Marca local: este dispositivo ya tuvo una cuenta Google vinculada. Evita que un
 *  fallo de restauración de sesión lo degrade silenciosamente a anónimo. */
export const HAD_ACCOUNT_KEY = 'cv-had-account'

/** Migración: si la build anterior guardó una cuenta Google en localStorage,
 *  marcar cv-had-account antes de cambiar a persistencia IndexedDB. */
function storedAccountInLocalStorage(): boolean {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (!key?.startsWith('firebase:authUser:')) continue
      const raw = localStorage.getItem(key)
      if (!raw) continue
      const user = JSON.parse(raw) as { email?: string | null; isAnonymous?: boolean }
      if (user?.email && user.isAnonymous !== true) return true
    }
  } catch {
    // localStorage corrupto o bloqueado: seguimos sin marca
  }
  return false
}

async function pushProgress(db: import('firebase/firestore').Firestore) {
  if (!uid) return
  const data = progressData(useProgress.getState())
  // nunca propagar un reset accidental a la nube
  if (Object.keys(data.completed).length === 0 && Object.keys(data.srs).length === 0 && data.xp === 0) {
    return
  }
  try {
    const { doc, setDoc } = await import('firebase/firestore')
    await setDoc(doc(db, 'users', uid), { progress: data, updatedAt: Date.now() }, { merge: true })
  } catch (err) {
    console.warn('[vault] no se pudo subir el progreso', err)
  }
}

function schedulePush() {
  if (!uid) return
  if (pushTimer) clearTimeout(pushTimer)
  pushTimer = setTimeout(() => {
    void loadFirebase().then((fb) => fb && pushProgress(fb.db))
  }, PUSH_DEBOUNCE_MS)
}

/** Se llama desde main.tsx al arrancar la app */
export function initSync() {
  if (!firebaseEnabled) {
    useAuth.getState().markReady()
    return
  }

  if (localStorage.getItem(HAD_ACCOUNT_KEY) !== '1' && storedAccountInLocalStorage()) {
    localStorage.setItem(HAD_ACCOUNT_KEY, '1')
  }

  void (async () => {
    const fb = await loadFirebase()
    if (!fb) return
    const { auth, db } = fb
    const {
      browserLocalPersistence,
      getRedirectResult,
      indexedDBLocalPersistence,
      onAuthStateChanged,
      setPersistence,
      signInAnonymously,
      signInWithCredential,
      signOut,
    } = await import('firebase/auth')
    const { doc, getDoc } = await import('firebase/firestore')

    // Persistencia duradera. IndexedDB es más resistente en Android/PWA que
    // localStorage; si el navegador no la soporta, caemos a localStorage.
    try {
      await setPersistence(auth, indexedDBLocalPersistence)
    } catch {
      await setPersistence(auth, browserLocalPersistence)
    }
    // Esperar a que Firebase restaure la sesión ANTES de decidir si somos anónimos.
    await auth.authStateReady()

    // Retorno del login por REDIRECT: si el Google elegido ya tenía cuenta, el link
    // llega como error aquí (tras la recarga) — reutilizamos su credencial para
    // ENTRAR a la cuenta, sin volver a pedir nada al morador.
    const redirect = await getRedirectResult(auth).catch(
      (err: { code?: string; customData?: { credential?: unknown } }) => {
        if (err?.code === 'auth/credential-already-in-use' && err.customData?.credential) {
          preferCloudOnNextAuth()
          return signInWithCredential(auth, err.customData.credential as never).catch(() => null)
        }
        return null
      },
    )
    if (redirect?.user?.email) {
      localStorage.setItem(HAD_ACCOUNT_KEY, '1')
    }

    onAuthStateChanged(auth, (user) => {
      if (user) {
        // Si Firebase restauró un anónimo pero este dispositivo ya tuvo cuenta,
        // no la pisoteamos: cerramos el anónimo y pedimos reconectar.
        if (user.isAnonymous && localStorage.getItem(HAD_ACCOUNT_KEY) === '1') {
          void signOut(auth)
          useAuth.getState().set('expired', null, null)
          useAuth.getState().markReady()
          return
        }

        if (user.email) localStorage.setItem(HAD_ACCOUNT_KEY, '1')

        // Política: el inicio de sesión EXPLÍCITO con Google prioriza la nube
        // (recuperas tu cuenta tal cual estaba en la base de datos).
        // El flag sobrevive a la recarga del login por REDIRECT (sessionStorage).
        const preferCloud =
          (cloudPreferred || sessionStorage.getItem(CLOUD_FLAG) === '1') && Boolean(user.email)
        cloudPreferred = false
        sessionStorage.removeItem(CLOUD_FLAG)
        uid = user.uid
        useAuth
          .getState()
          .set(user.email ? 'account' : 'anon', user.uid, user.email, user.metadata.creationTime)
        void (async () => {
          try {
            const snap = await getDoc(doc(db, 'users', user.uid))
            const remote = snap.data() as { progress?: ProgressState } | undefined
            const local = useProgress.getState()

            // ¿El local está "vacío"? (reset accidental / primera visita en este dispositivo)
            const localEmpty =
              Object.keys(local.completed).length === 0 &&
              Object.keys(local.srs).length === 0 &&
              local.xp === 0

            if (remote?.progress && (preferCloud || (remote.progress.updatedAt ?? 0) > local.updatedAt)) {
              // la nube manda: adoptar (siempre al iniciar sesión explícito con cuenta)
              useProgress.getState().hydrate(remote.progress)
            } else if (localEmpty && remote?.progress) {
              // el local se vació por un accidente pero la nube tiene progreso: RECUPERAR
              console.warn('[vault] local vacío: recuperando progreso desde la nube')
              useProgress.getState().hydrate(remote.progress)
            } else if (!localEmpty) {
              // el local manda (o el remoto no existe): asegurar que la nube se pinta
              schedulePush()
            }
          } catch (err) {
            console.warn('[vault] no se pudo leer el progreso remoto', err)
          }
        })()
      } else {
        if (localStorage.getItem(HAD_ACCOUNT_KEY) === '1') {
          // Tenía cuenta pero la sesión no se pudo restaurar: NO crear un anónimo
          // que la sobrescriba. El progreso local sigue; el Perfil pide reconectar.
          useAuth.getState().set('expired', null, null)
        } else {
          // primera visita / sesión cerrada: entra como morador anónimo
          signInAnonymously(auth).catch((err) => {
            console.warn('[vault] auth anónima falló', err)
          })
        }
      }
      useAuth.getState().markReady()
    })
  })()

  // cualquier cambio local → subir (con debounce)
  useProgress.subscribe((state, prev) => {
    if (state.updatedAt !== prev.updatedAt) schedulePush()
  })
}

/** Marca el próximo inicio de sesión como "recuperación de cuenta": la nube prioriza.
 *  Se guarda también en sessionStorage para sobrevivir al login por redirect. */
export function preferCloudOnNextAuth() {
  cloudPreferred = true
  sessionStorage.setItem(CLOUD_FLAG, '1')
}
