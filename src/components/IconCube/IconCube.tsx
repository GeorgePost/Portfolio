import { useState } from 'react';

interface IconCubeProps {
  /** Base background colour for the cube face (e.g. '#0277bd') */
  color: string;
  /** Fallback emoji shown when no iconImage is provided or the image fails to load */
  emoji: string;
  /**
   * Optional path to an image file served from /public/.
   * Example: '/icons/about.png'
   * When provided the image is rendered instead of the emoji.
   * On load error the emoji fallback is shown automatically.
   * Supported formats: PNG, JPG, WebP, SVG.
   * Recommended size: 52×52px or larger (rendered at 26–30px inside the cube).
   */
  iconImage?: string;
  /** Cube width/height in pixels. Defaults to 56. */
  size?: number;
}

/**
 * IconCube
 *
 * A 3D-style glossy icon cube used inside every channel tile and panel header.
 *
 * Three visual layers (all CSS, no actual 3D):
 *   1. Base layer  — solid `color` background with inner highlight/shadow borders.
 *   2. Specular    — ::before gradient (160° top-left → transparent) simulates a
 *                    glass dome catching light.
 *   3. Icon layer  — either an <img> (if iconImage is set) or the emoji character.
 *                    Images have their image-rendering sharpened and are not draggable.
 *
 * The bottom shadow (::after) is approximated with a box-shadow on the outer wrapper.
 */
export function IconCube({ color, emoji, iconImage, size = 56 }: IconCubeProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = !!iconImage && !imgError;
  const iconSize = Math.round(size * 0.46); // ~26px at size=56

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        borderRadius: 'var(--icon-radius)',
        background: `linear-gradient(160deg, ${color} 0%, ${color}99 100%)`,
        // Inner highlight top, inner shadow bottom
        boxShadow: `
          inset 0 1px 0 rgba(255,255,255,0.3),
          inset 0 -1px 0 rgba(0,0,0,0.2),
          0 4px 12px rgba(0,0,0,0.4)
        `,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      {/* Specular highlight — glassy dome effect */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'var(--icon-radius)',
          background: 'linear-gradient(160deg, rgba(255,255,255,0.45) 0%, transparent 55%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Bottom shadow gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'var(--icon-radius)',
          background: 'linear-gradient(0deg, rgba(0,0,0,0.3) 0%, transparent 50%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Icon — image if provided, emoji fallback otherwise */}
      {showImage ? (
        <img
          src={iconImage}
          alt={emoji}
          draggable={false}
          onError={() => setImgError(true)}
          style={{
            width: iconSize,
            height: iconSize,
            objectFit: 'contain',
            imageRendering: 'auto',
            position: 'relative',
            zIndex: 2,
            userSelect: 'none',
          }}
        />
      ) : (
        <span
          style={{
            fontSize: iconSize,
            lineHeight: 1,
            position: 'relative',
            zIndex: 2,
            userSelect: 'none',
          }}
        >
          {emoji}
        </span>
      )}
    </div>
  );
}
