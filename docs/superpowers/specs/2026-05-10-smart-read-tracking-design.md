# Spec: Smart Read Tracking (Local-First)

## 1. Overview
Implement a "Smart Read" feature that tracks user engagement time on articles and marks them as "Read" or "In Progress" based on their predicted reading time. This system is entirely local-first (no login required) and uses `LocalStorage` for persistence.

## 2. Requirements
- **Dynamic Read Time Calculation:** Predict read time based on actual word count (225 WPM average).
- **Engagement Tracking:** Track time spent on the article page only when the tab is active and visible.
- **Threshold for "Read":** Mark as "READ" once 80% of predicted time is reached.
- **Local Persistence:** Save progress (`slug`, `progressPercent`, `isRead`) in `LocalStorage`.
- **Visual Feedback:** 
  - Show a progress bar on article cards (Home/Category/Article pages).
  - Show a "✓ READ" badge on completed articles.
- **Universal Implementation:** Use `graphify` to identify all article-rendering components for consistent styling.

## 3. Technical Design

### 3.1 Data Schema (LocalStorage)
Key: `mittified-read-progress`
Type: `Object<slug, ProgressData>`
```typescript
interface ProgressData {
  slug: string;
  progress: number; // 0 to 100
  lastViewed: number; // timestamp
  isRead: boolean;
}
```

### 3.2 Read Time Engine
- **Formula:** `(wordCount / 225) * 60` (seconds).
- **Minimum:** 30 seconds for very short content.
- **Implementation:** A custom hook `useReadTracker(article)` that handles the timer and persistence.

### 3.3 Component Architecture
- **`ReadTracker` Hook:** Encapsulates `useEffect` with visibility listeners and `setInterval`.
- **`ReadProgressIndicator` Component:** Shared UI component for the progress bar and "READ" badge.
- **Integration Points:**
  - `client/src/pages/Article.jsx`: Active tracking.
  - `client/src/pages/Home.jsx`: Display progress on cards.
  - `client/src/pages/Category.jsx`: Display progress on cards.
  - `client/src/components/ArticleCard.jsx` (if exists): Centralized card UI.

## 4. Success Criteria
- Opening an article and reading for 80% of its duration marks it as "READ".
- Returning to the Home page shows the updated status on that article's card.
- Refreshing the browser preserves the "Read" status.
- Time spent with the tab hidden/inactive does not contribute to progress.
