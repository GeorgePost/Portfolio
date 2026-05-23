import { useState, useEffect } from 'react';
import type { ChannelId } from '../../data/channels';

interface BottomBarProps {
  onOpen: (id: ChannelId, tileKey: string) => void;
}

export function BottomBar({ onOpen }: BottomBarProps) {
  const [clock, setClock] = useState(() => formatClock(new Date()));

  useEffect(() => {
    const id = setInterval(() => setClock(formatClock(new Date())), 1000);
    return () => clearInterval(id);
  }, []);

  const circleStyle: React.CSSProperties = {
    width: 58,
    height: 58,
    borderRadius: '50%',
    border: '1.5px solid rgba(43,134,200,0.28)',
    background: 'linear-gradient(180deg, rgba(255,255,255,0.90), rgba(220,240,255,0.80))',
    boxShadow: '0 2px 10px rgba(28,70,120,0.10), inset 0 1px 0 rgba(255,255,255,0.80)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'transform 150ms var(--ease-hover), box-shadow 150ms',
    cursor: 'pointer',
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: 88,
        borderRadius: '0',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.82), rgba(240,248,255,0.90))',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid rgba(43,134,200,0.14)',
        boxShadow: '0 -2px 12px rgba(28,70,120,0.08), inset 0 1px 0 rgba(255,255,255,0.70)',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '0 18px',
        zIndex: 50,
      }}
    >
      {/* Wordmark circle */}
      <div style={circleStyle}
        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.06)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
      >
        <span style={{
          fontFamily: 'var(--font-main)',
          fontWeight: 700,
          fontSize: 22,
          color: 'var(--accent-blue)',
          userSelect: 'none',
        }}>GP</span>
      </div>

      {/* Center clock stack */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{
            fontFamily: 'var(--font-main)',
            fontWeight: 700,
            fontSize: 32,
            letterSpacing: 2,
            color: 'var(--text-primary)',
            userSelect: 'none',
          }}>
            {clock.time}
          </span>
          <span style={{
            fontFamily: 'var(--font-main)',
            fontWeight: 600,
            fontSize: 14,
            letterSpacing: 1,
            color: 'var(--text-secondary)',
            userSelect: 'none',
          }}>
            {clock.ampm}
          </span>
        </div>
        <span style={{
          fontFamily: 'var(--font-main)',
          fontWeight: 600,
          fontSize: 12,
          letterSpacing: 1,
          color: 'var(--text-muted)',
          userSelect: 'none',
        }}>
          {clock.date}
        </span>
      </div>

      {/* Mail circle */}
      <div
        style={circleStyle}
        onClick={() => onOpen('contact', 'tile-5')}
        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.06)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
      >
        <span style={{
          fontSize: 22,
          color: 'var(--accent-blue)',
          userSelect: 'none',
        }}>✉</span>
      </div>
    </div>
  );
}

interface ClockParts { time: string; ampm: string; date: string }

function formatClock(d: Date): ClockParts {
  let h = d.getHours();
  const m = d.getMinutes();
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;

  const days   = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];

  return {
    time: `${h}:${String(m).padStart(2, '0')}`,
    ampm,
    date: `${days[d.getDay()]} · ${months[d.getMonth()]} ${d.getDate()}`,
  };
}
