import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (token, userData = null) => {
    localStorage.setItem("token", token);
    setUser(userData || { loggedIn: true });
  };

  const logout = () => {

    localStorage.removeItem("token");

    setUser(null);

    window.location.href="/";

};

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);