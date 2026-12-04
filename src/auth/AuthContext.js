import { createContext, useContext, useEffect, useState } from 'react';
import {
  getCsrfToken,
  getCurrentUser,
  loginRequest,
  logoutRequest,
  setCsrfToken,
} from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const response = await getCurrentUser();
        const csrfResponse = await getCsrfToken();
        setCsrfToken(csrfResponse.data.token);
        setUser(response.data);
      } catch (error) {
        setCsrfToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = async (email, password) => {
    const csrfResponse = await getCsrfToken();
    await loginRequest(email, password, csrfResponse.data.token);
    const userResponse = await getCurrentUser();
    const refreshedCsrfResponse = await getCsrfToken();
    setCsrfToken(refreshedCsrfResponse.data.token);
    setUser(userResponse.data);
  };

  const logout = async () => {
    const csrfResponse = await getCsrfToken();
    await logoutRequest(csrfResponse.data.token);
    setCsrfToken(null);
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