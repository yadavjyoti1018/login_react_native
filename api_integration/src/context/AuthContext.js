import React, { createContext, useState } from "react";
import { loginApi, registerApi } from "../services/AuthService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    try {
      setLoading(true);

      const data = await loginApi(email, password);

      if (data.token) {
        setUser(data);
      }

    } catch (error) {
      console.log("Login error", error);
    } finally {
      setLoading(false);
    }
  };

  const register = async (email, password) => {
    try {
      setLoading(true);

      const data = await registerApi(email, password);

      if (data.token) {
        setUser(data);
      }

    } catch (error) {
      console.log("Register error", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};