import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [users, setUsers] = useState([]);

  const register = (userData) => {
    const existingUser = users.find(u => u.email === userData.email);
    if (existingUser) {
      return { success: false, error: "Cet email est déjà utilisé" };
    }

    const newUser = {
      id: Date.now(),
      nom: userData.nom,
      prenom: userData.prenom,
      email: userData.email,
      password: userData.password,
      categories: userData.categories || []
    };

    setUsers([...users, newUser]);
    
    // Ne pas connecter automatiquement après inscription
    // L'utilisateur devra se connecter avec ses identifiants
    
    return { success: true };
  };

  const login = (email, password) => {
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      setUser(foundUser);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateUser = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    
    setUsers(users.map(u => u.id === user.id ? updatedUser : u));
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, register, users, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
