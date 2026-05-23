import { useState, useEffect } from 'react';

export function TopBar() {
  const [time, setTime] = useState(() => formatTime(new Date()));

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(new Date())), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 44,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 22px',
        background: 'rgba(255,255,255,0.82)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(43,134,200,0.14)',
        boxShadow: '0 1px 8px rgba(28,70,120,0.08)',
        zIndex: 50,
      }}
    >
      {/* Wordmark */}
      <span
        style={{
          fontFamily: 'var(--font-main)',
          fontWeight: 700,
          fontSize: 22,
          color: 'var(--accent-blue)',
          letterSpacing: '-0.5px',
          userSelect: 'none',
        }}
      >
        GP
      </span>

      {/* Live clock */}
      <span
        style={{
          fontFamily: 'var(--font-main)',
          fontWeight: 600,
          fontSize: 13,
          color: 'var(--text-secondary)',
          letterSpacing: '0.3px',
        }}
      >
        {time}
      </span>
    </div>
  );
}

function formatTime(d: Date): string {
  let h = d.getHours();
  const m = d.getMinutes();
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${String(m).padStart(2, '0')} ${ampm}`;
}
