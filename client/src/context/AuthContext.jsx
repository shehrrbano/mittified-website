import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { login as apiLogin } from '../api.js';

const AuthContext = createContext(null);
const TOKEN_KEY = 'mittified-token';
const USER_KEY = 'mittified-user';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(USER_KEY) || 'null'); } catch { return null; }
  });

  useEffect(() => {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user]);

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthed: Boolean(token),
      async signIn(email, password) {
        const res = await apiLogin(email, password);
        setToken(res.token);
        setUser(res.user);
        return res.user;
      },
      signOut() {
        setToken('');
        setUser(null);
      },
    }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
