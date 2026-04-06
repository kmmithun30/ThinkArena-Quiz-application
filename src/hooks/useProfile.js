// useProfile.js — custom hook that listens to live profile updates
import { useState, useEffect } from 'react';
import { loadProfile } from '../services/ProfileStore';

export const useProfile = () => {
  const [profile, setProfile] = useState(() => loadProfile());

  useEffect(() => {
    const handler = (e) => setProfile(e.detail);
    window.addEventListener('profileUpdated', handler);
    return () => window.removeEventListener('profileUpdated', handler);
  }, []);

  return profile;
};
