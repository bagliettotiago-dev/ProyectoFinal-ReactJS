import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth, firebaseConfigured } from "../firebase/config.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  useEffect(() => {
    if (!firebaseConfigured || !auth) {
      setLoadingAuth(false);
      return undefined;
    }
    return onAuthStateChanged(auth, currentUser => {
      setUser(currentUser);
      setLoadingAuth(false);
    });
  }, []);

  async function login(email, password) {
    if (!auth) throw new Error("Configurá Firebase en el archivo .env para habilitar el acceso.");
    return signInWithEmailAndPassword(auth, email, password);
  }

  async function register(nombre, email, password) {
    if (!auth) throw new Error("Configurá Firebase en el archivo .env para habilitar el registro.");
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    if (nombre.trim()) await updateProfile(credential.user, { displayName: nombre.trim() });
    setUser({ ...credential.user, displayName: nombre.trim() });
    return credential;
  }

  async function logout() {
    if (auth) await signOut(auth);
    setUser(null);
  }

  const value = useMemo(() => ({
    user, loadingAuth, login, register, logout, firebaseConfigured
  }), [user, loadingAuth]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe utilizarse dentro de AuthProvider.");
  return context;
}
