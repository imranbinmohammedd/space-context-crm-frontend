import { createContext, useContext, useEffect, useState } from 'react';
import {
  getCsrfToken,
  getCurrentUser,
  loginRequest,
  logoutRequest,
} from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentUser()
      .then((response) => setUser(response.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const csrfResponse = await getCsrfToken();
    await loginRequest(email, password, csrfResponse.data.token);
    const userResponse = await getCurrentUser();
    setUser(userResponse.data);
  };

  const logout = async () => {
    const csrfResponse = await getCsrfToken();
    await logoutRequest(csrfResponse.data.token);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}