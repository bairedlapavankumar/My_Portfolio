import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { portfolioApi } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const verifySession = useCallback(async () => {
    const token = localStorage.getItem('portfolio_admin_token');
    if (!token) {
      setAdmin(null);
      setCheckingAuth(false);
      return;
    }

    try {
      const res = await portfolioApi.getMe();
      if (res?.success && res?.admin) {
        setAdmin(res.admin);
      } else {
        localStorage.removeItem('portfolio_admin_token');
        setAdmin(null);
      }
    } catch {
      localStorage.removeItem('portfolio_admin_token');
      setAdmin(null);
    } finally {
      setCheckingAuth(false);
    }
  }, []);

  useEffect(() => {
    verifySession();
  }, [verifySession]);

  const login = async (email, password) => {
    const res = await portfolioApi.login({ email, password });
    if (res?.token) {
      localStorage.setItem('portfolio_admin_token', res.token);
      setAdmin(res.admin);
    }
    return res;
  };

  const logout = () => {
    localStorage.removeItem('portfolio_admin_token');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, checkingAuth, login, logout, verifySession }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
