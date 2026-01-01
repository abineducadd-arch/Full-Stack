import { createContext, useState, useEffect } from "react";
import API from "../Api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
      API.defaults.headers.Authorization = `Bearer ${token}`;
      setUser({ username: "LoggedIn" }); // you can fetch user info here
    } else {
      localStorage.removeItem("token");
      API.defaults.headers.Authorization = "";
      setUser(null);
    }
  }, [token]);

  const login = (accessToken) => setToken(accessToken);
  const logout = () => setToken("");

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
