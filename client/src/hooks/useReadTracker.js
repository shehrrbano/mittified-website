import { useState, useEffect, useRef } from 'react';
import api from '../api.js';

const STORAGE_KEY = 'mittified-read-progress';
const WPM = 225;
const THRESHOLD = 0.8;

export function useReadTracker(article) {
  const [progress, setProgress] = useState(0);
  const [isRead, setIsRead] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!article || !article.body) return;

    // Load initial state
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const item = saved[article.slug] || { progress: 0, isRead: false };
    setProgress(item.progress);
    setIsRead(item.isRead);

    if (item.isRead) return;

    // Calculate target time
    const wordCount = article.body.split(/\s+/).length;
    let targetSeconds = Math.max(30, (wordCount / WPM) * 60);
    if (localStorage.getItem('mittified-fast-test')) targetSeconds = 3;

    const startTimer = () => {
      timerRef.current = setInterval(() => {
        if (document.visibilityState !== 'visible') return;

        setProgress((prev) => {
          const next = Math.min(100, prev + (1 / targetSeconds) * 100);
          
          // Save every 5% increment or when finished
          if (next >= prev + 5 || next === 100) {
            const currentSaved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
            const updatedIsRead = next >= THRESHOLD * 100;
            currentSaved[article.slug] = {
              slug: article.slug,
              progress: next,
              isRead: updatedIsRead,
              lastViewed: Date.now()
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(currentSaved));
            if (updatedIsRead && !isRead) {
              setIsRead(true);
              // Fire analytics call when marked as read
              api.post(`/analytics/${article.slug}/complete`).catch(e => console.error(e));
            }
          }
          return next;
        });
      }, 1000);
    };

    startTimer();

    return () => clearInterval(timerRef.current);
  }, [article?.slug, article?.body, isRead]);

  return { progress, isRead };
}

/**
 * Helper to get read progress for a specific slug from LocalStorage.
 * @param {string} slug - Article slug.
 * @returns {Object} Progress data.
 */
export function getReadProgress(slug) {
  if (typeof window === 'undefined') return { progress: 0, isRead: false };
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  return saved[slug] || { progress: 0, isRead: false };
}
