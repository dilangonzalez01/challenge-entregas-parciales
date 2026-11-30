import { createContext, useContext } from "react";
import { useFirebaseAuth } from "../hooks/useFirebaseAuth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const authState = useFirebaseAuth();

  return <AuthContext.Provider value={authState}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
}