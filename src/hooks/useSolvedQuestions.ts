'use client';

import { useState, useEffect } from 'react';

const STORAGE_KEY = 'dsaprep-solved-questions';

export function useSolvedQuestions() {
  const [solvedSlugs, setSolvedSlugs] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const loadSolved = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSolvedSlugs(JSON.parse(stored));
      } else {
        setSolvedSlugs([]);
      }
    } catch {
      setSolvedSlugs([]);
    }
    setIsLoaded(true);
  };

  useEffect(() => {
    loadSolved();

    const handleUpdate = () => {
      loadSolved();
    };

    window.addEventListener('storage-solved-updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener('storage-solved-updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const toggleSolved = (slug: string) => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      let current: string[] = stored ? JSON.parse(stored) : [];

      if (current.includes(slug)) {
        current = current.filter((s) => s !== slug);
      } else {
        current.push(slug);
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
      setSolvedSlugs(current);
      window.dispatchEvent(new Event('storage-solved-updated'));
    } catch (e) {
      console.error('Error toggling solved:', e);
    }
  };

  return {
    solvedSlugs,
    isLoaded,
    toggleSolved,
    isSolved: (slug: string) => solvedSlugs.includes(slug),
  };
}
