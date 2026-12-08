import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import { getProfile } from './data';

const Ctx = createContext({ user: null, profile: null, ready: false, refresh: () => {} });

export function SessionProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [ready, setReady] = useState(false);

  const refresh = async (u = auth.currentUser) => {
    setProfile(u ? await getProfile(u.uid).catch(() => null) : null);
  };

  useEffect(() => onAuthStateChanged(auth, async (u) => {
    setUser(u);
    await refresh(u);
    setReady(true);
  }), []);

  return <Ctx.Provider value={{ user, profile, ready, refresh }}>{children}</Ctx.Provider>;
}

export const useSession = () => useContext(Ctx);
