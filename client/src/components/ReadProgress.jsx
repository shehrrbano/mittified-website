import React from 'react';

/**
 * Visual progress bar for reading.
 */
export function ProgressBar({ progress, variant = 'thick' }) {
  const height = variant === 'thick' ? '4px' : '2px';
  const color = progress >= 80 ? '#4ade80' : '#fbbf24';

  return (
    <div className="progress-bar" style={{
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

/**
 * Badge shown on article cards if article is marked as read.
 */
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
