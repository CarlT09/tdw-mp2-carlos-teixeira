import { createContext, useContext, useEffect, useReducer } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import { auth, firebaseConfigured, googleProvider } from '../services/firebase'

const AtlasContext = createContext(null)

const storageKey = (uid) => `perigee_saved_${uid}`

function readSaved(uid) {
  if (!uid) return []
  try {
    const raw = localStorage.getItem(storageKey(uid))
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeSaved(uid, list) {
  if (!uid) return
  try {
    localStorage.setItem(storageKey(uid), JSON.stringify(list))
  } catch {
    // Ignore storage quota errors
  }
}

const initialState = {
  user: null,
  authLoading: firebaseConfigured,
  saved: [],
}

function atlasReducer(state, action) {
  switch (action.type) {
    case 'AUTH_READY':
      return {
        ...state,
        user: action.user,
        authLoading: false,
        saved: action.user ? readSaved(action.user.uid) : [],
      }
    case 'TOGGLE_SAVED': {
      if (!state.user) return state
      const exists = state.saved.some((item) => item.id === action.satellite.id)
      const next = exists
        ? state.saved.filter((item) => item.id !== action.satellite.id)
        : [
            {
              id: action.satellite.id,
              name: action.satellite.name,
              no: action.satellite.no,
              kind: action.satellite.kind,
              orbitZone: action.satellite.orbitZone,
              alt: action.satellite.alt,
              altLabel: action.satellite.altLabel,
              incl: action.satellite.incl,
              accent: action.satellite.accent,
              note: '',
              savedAt: new Date().toISOString(),
            },
            ...state.saved,
          ]
      writeSaved(state.user.uid, next)
      return { ...state, saved: next }
    }
    case 'UPDATE_NOTE': {
      if (!state.user) return state
      const next = state.saved.map((item) =>
        item.id === action.id ? { ...item, note: action.note } : item,
      )
      writeSaved(state.user.uid, next)
      return { ...state, saved: next }
    }
    case 'AUTH_LOGOUT':
      return { ...state, user: null, authLoading: false, saved: [] }
    default:
      return state
  }
}

function friendlyAuthError(err) {
  const code = err?.code || ''
  if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found')) {
    return 'Wrong email or password. Please check and try again.'
  }
  if (code.includes('email-already-in-use')) {
    return 'An account with this email already exists.'
  }
  if (code.includes('weak-password')) {
    return 'Password must be at least 6 characters long.'
  }
  if (code.includes('invalid-email')) {
    return 'Please enter a valid email address.'
  }
  if (code.includes('popup-closed-by-user')) {
    return 'Google sign-in window was closed before finishing.'
  }
  return err?.message || 'Authentication failed. Please try again.'
}

export function AtlasProvider({ children }) {
  const [state, dispatch] = useReducer(atlasReducer, initialState)

  useEffect(() => {
    if (!auth) {
      dispatch({ type: 'AUTH_READY', user: null })
      return undefined
    }
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      const cleanUser = firebaseUser
        ? {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Explorer',
          }
        : null
      dispatch({ type: 'AUTH_READY', user: cleanUser })
    })
    return () => unsub()
  }, [])

  const signIn = async (email, password) => {
    if (!auth) throw new Error('Firebase is not configured yet.')
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (err) {
      throw new Error(friendlyAuthError(err), { cause: err })
    }
  }

  const signUp = async (email, password) => {
    if (!auth) throw new Error('Firebase is not configured yet.')
    try {
      await createUserWithEmailAndPassword(auth, email, password)
    } catch (err) {
      throw new Error(friendlyAuthError(err), { cause: err })
    }
  }

  const signInWithGoogle = async () => {
    if (!auth || !googleProvider) throw new Error('Firebase is not configured yet.')
    try {
      await signInWithPopup(auth, googleProvider)
    } catch (err) {
      throw new Error(friendlyAuthError(err), { cause: err })
    }
  }

  const logout = async () => {
    if (!auth) return
    await signOut(auth)
    dispatch({ type: 'AUTH_LOGOUT' })
  }

  const toggleSaved = (satellite) => dispatch({ type: 'TOGGLE_SAVED', satellite })
  const updateNote = (id, note) => dispatch({ type: 'UPDATE_NOTE', id, note })
  const isSaved = (id) => state.saved.some((item) => item.id === String(id))

  return (
    <AtlasContext.Provider
      value={{
        user: state.user,
        authLoading: state.authLoading,
        saved: state.saved,
        firebaseConfigured,
        signIn,
        signUp,
        signInWithGoogle,
        logout,
        toggleSaved,
        updateNote,
        isSaved,
      }}
    >
      {children}
    </AtlasContext.Provider>
  )
}

export function useAtlas() {
  const ctx = useContext(AtlasContext)
  if (!ctx) throw new Error('useAtlas must be used inside AtlasProvider')
  return ctx
}