
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("projectflow_user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const register = (name, email, password, role) => {
    const accounts = JSON.parse(
      localStorage.getItem("projectflow_accounts") || "[]"
    );

    const existingAccount = accounts.find(
      (account) => account.email.toLowerCase() === email.toLowerCase()
    );

    if (existingAccount) {
      return {
        success: false,
        message: "Cette adresse email est déjà utilisée."
      };
    }

    const newAccount = {
      id: Date.now(),
      name,
      email,
      password,
      role
    };

    accounts.push(newAccount);

    localStorage.setItem(
      "projectflow_accounts",
      JSON.stringify(accounts)
    );

    return {
      success: true,
      message: "Votre compte a été créé avec succès !"
    };
  };

  const login = (email, password) => {
    const accounts = JSON.parse(
      localStorage.getItem("projectflow_accounts") || "[]"
    );

    const account = accounts.find(
      (item) =>
        item.email.toLowerCase() === email.toLowerCase() &&
        item.password === password
    );

    if (!account) {
      return false;
    }

    const connectedUser = {
      id: account.id,
      name: account.name,
      email: account.email,
      role: account.role
    };

    localStorage.setItem(
      "projectflow_user",
      JSON.stringify(connectedUser)
    );

    setUser(connectedUser);
    return true;
  };

  const logout = () => {
    localStorage.removeItem("projectflow_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
