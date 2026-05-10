# Smart Read Tracking Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement a local-first read tracking system that marks articles as "read" based on 80% engagement time.

**Architecture:** Use a custom React hook for the timing logic (aware of tab visibility) and `LocalStorage` for persistence. UI components will show progress bars and "Read" badges on cards and the article page.

**Tech Stack:** React, LocalStorage, CSS.

---

### Task 1: Create the Read Tracker Hook

**Files:**
- Create: `client/src/hooks/useReadTracker.js`

- [ ] **Step 1: Write the tracking hook**
```javascript
import { useState, useEffect, useRef } from 'react';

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
    const targetSeconds = Math.max(30, (wordCount / WPM) * 60);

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
            if (updatedIsRead && !isRead) setIsRead(true);
          }
          return next;
        });
      }, 1000);
    };

    startTimer();

    return () => clearInterval(timerRef.current);
  }, [article?.slug]);

  return { progress, isRead };
}

export function getReadProgress(slug) {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  return saved[slug] || { progress: 0, isRead: false };
}
```

- [ ] **Step 2: Commit**
```bash
git add client/src/hooks/useReadTracker.js
git commit -m "feat: add useReadTracker hook for local-first read tracking"
```

---

### Task 2: Create UI Components for Progress

**Files:**
- Create: `client/src/components/ReadProgress.jsx`

- [ ] **Step 1: Write the Progress UI component**
```jsx
import React from 'react';

export function ProgressBar({ progress, variant = 'thick' }) {
  if (progress <= 0) return null;
  
  const height = variant === 'thick' ? '4px' : '2px';
  const color = progress >= 80 ? '#4ade80' : '#fbbf24';

  return (
    <div style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '100%',
      height: height,
      background: 'rgba(255,255,255,0.1)',
      zIndex: 10
    }}>
      <div style={{
        width: `${progress}%`,
        height: '100%',
        background: color,
        transition: 'width 0.3s ease'
      }} />
    </div>
  );
}

export function ReadBadge({ isRead }) {
  if (!isRead) return null;
  return (
    <div className="read-status" style={{
      position: 'absolute',
      top: '12px',
      right: '12px',
      background: 'rgba(0,0,0,0.8)',
      padding: '4px 10px',
      borderRadius: '4px',
      fontSize: '12px',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      border: '1px solid #444',
      zIndex: 10
    }}>
      <span style={{ color: '#4ade80', fontWeight: 'bold' }}>✓</span> READ
    </div>
  );
}
```

- [ ] **Step 2: Commit**
```bash
git add client/src/components/ReadProgress.jsx
git commit -m "feat: add ProgressBar and ReadBadge components"
```

---

### Task 3: Integrate Tracking into Article Page

**Files:**
- Modify: `client/src/pages/Article.jsx`

- [ ] **Step 1: Use the hook and show progress**
```jsx
// Import hook and components
import { useReadTracker } from '../hooks/useReadTracker';
import { ProgressBar } from '../components/ReadProgress';

// Inside Article component:
const { progress, isRead } = useReadTracker(article);

// Inside the return (above or below cover image):
<div className="article-cover" style={{ position: 'relative' }}>
  <img src={article.coverImage} alt="" />
  <ProgressBar progress={progress} />
  {/* ... */}
</div>
```

- [ ] **Step 2: Commit**
```bash
git add client/src/pages/Article.jsx
git commit -m "feat: integrate read tracking into Article page"
```

---

### Task 4: Integrate Progress into Home and Category Pages

**Files:**
- Modify: `client/src/pages/Home.jsx`
- Modify: `client/src/pages/Category.jsx`

- [ ] **Step 1: Load progress for article lists**
```jsx
// Import helper
import { getReadProgress } from '../hooks/useReadTracker';
import { ProgressBar, ReadBadge } from '../components/ReadProgress';

// When rendering article cards:
const progressData = getReadProgress(article.slug);

// Wrap the card/image with the indicators
<div className="article-card-image" style={{ position: 'relative' }}>
  <img src={article.coverImage} />
  <ReadBadge isRead={progressData.isRead} />
  <ProgressBar progress={progressData.progress} variant="thin" />
</div>
```

- [ ] **Step 2: Commit**
```bash
git add client/src/pages/Home.jsx client/src/pages/Category.jsx
git commit -m "feat: show read progress on Home and Category pages"
```
