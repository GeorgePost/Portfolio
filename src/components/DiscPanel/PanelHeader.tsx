import { IconCube } from '../IconCube/IconCube';

interface PanelHeaderProps {
  iconColor: string;
  emoji: string;
  /** Optional image for the header icon cube */
  iconImage?: string;
  title: string;
  subtitle: string;
}

/**
 * PanelHeader
 *
 * 72px tall header row inside DiscPanel.
 * Flex row: [IconCube 52px] [title + subtitle stack]
 */
export function PanelHeader({ iconColor, emoji, iconImage, title, subtitle }: PanelHeaderProps) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '16px 24px',
      borderBottom: '1px solid rgba(43,134,200,0.14)',
      minHeight: 72,
      flexShrink: 0,
    }}>
      <IconCube color={iconColor} emoji={emoji} iconImage={iconImage} size={52} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 3, overflow: 'hidden' }}>
        <span style={{
          fontFamily: 'var(--font-main)',
          fontWeight: 800,
          fontSize: 28,
          color: 'var(--text-primary)',
          lineHeight: 1.1,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}>
          {title}
        </span>
        <span style={{
          fontFamily: 'var(--font-main)',
          fontWeight: 600,
          fontSize: 13,
          color: 'var(--text-secondary)',
        }}>
          {subtitle}
        </span>
      </div>
    </div>
  );
}
