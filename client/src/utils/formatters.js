export function formatTimeAgo(date) {
  if (!date) return 'Just now';
  const seconds = Math.floor((Date.now() - new Date(date)) / 1000);
  
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + ' years ago';
  
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + ' months ago';
  
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + ' days ago';
  
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + ' hours ago';
  
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + ' minutes ago';
  
  return 'Just now';
}

export function formatViews(views) {
  if (typeof views !== 'number' || views < 1000) return String(views || 0);
  return (views / 1000).toFixed(1) + 'K';
}
