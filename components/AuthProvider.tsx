'use client';

import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, UserData } from '@/lib/firebase';
import { useAuth } from '@/store/useAuth';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, setUserData, setLoading } = useAuth();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        const userRef = doc(db, 'users', user.uid);
        const userSnap = await getDoc(userRef);
        
        if (userSnap.exists()) {
          setUserData(userSnap.data() as UserData);
        } else {
          // Determine initial role based on env or default FREE
          let initialRole = 'FREE';
          // Very basic check for admin email from env if we had it exposed
          // Not exposing ADMIN_EMAIL via NEXT_PUBLIC_, so we just default.
          const newUserData: UserData = {
            uid: user.uid,
            email: user.email || '',
            username: user.displayName || user.email?.split('@')[0] || 'User',
            role: initialRole as 'FREE',
            createdAt: Date.now(),
            badges: [],
            ramLimit: 4096, // 4GB
            cpuLimit: 100, // 100%
            panelsLimit: 1,
            panelsCreated: 0,
          };
          await setDoc(userRef, newUserData);
          setUserData(newUserData);
        }
      } else {
        setUserData(null);
      }
      setLoading(false);
    });

    return () => unsub();
  }, [setUser, setUserData, setLoading]);

  return <>{children}</>;
}
