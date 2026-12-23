import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotionSafe } from '../../hooks/useViewportAndMotion';

export type CrystalButtonVariant = 'hero' | 'nav' | 'project' | 'social';
export type CrystalButtonTone = 'primary' | 'secondary';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface CommonProps {
  variant?: CrystalButtonVariant;
  tone?: CrystalButtonTone;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}

type ButtonProps = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined;
  };

type AnchorProps = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    href: string;
  };

export type CrystalButtonProps = ButtonProps | AnchorProps;

export const CrystalButton: React.FC<CrystalButtonProps> = ({
  variant = 'hero',
  tone = 'primary',
  className = '',
  children,
  ariaLabel,
  ...rest
}) => {
  const reducedMotion = useReducedMotionSafe();
  const elRef = useRef<HTMLElement | null>(null);
  const targetTiltRef = useRef({ rx: 0, ry: 0, mx: 50, my: 50 });
  const currentTiltRef = useRef({ rx: 0, ry: 0, mx: 50, my: 50 });
  const rafRef = useRef<number | null>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const stepTilt = useCallback(() => {
    const node = elRef.current;
    if (!node) {
      rafRef.current = null;
      return;
    }

    const cur = currentTiltRef.current;
    const tgt = targetTiltRef.current;
    const lerp = 0.22;

    cur.rx += (tgt.rx - cur.rx) * lerp;
    cur.ry += (tgt.ry - cur.ry) * lerp;
    cur.mx += (tgt.mx - cur.mx) * lerp;
    cur.my += (tgt.my - cur.my) * lerp;

    node.style.setProperty('--rx', `${cur.rx.toFixed(2)}deg`);
    node.style.setProperty('--ry', `${cur.ry.toFixed(2)}deg`);
    node.style.setProperty('--mx', `${cur.mx.toFixed(1)}%`);
    node.style.setProperty('--my', `${cur.my.toFixed(1)}%`);

    const settled =
      Math.abs(tgt.rx - cur.rx) < 0.02 &&
      Math.abs(tgt.ry - cur.ry) < 0.02 &&
      Math.abs(tgt.mx - cur.mx) < 0.15 &&
      Math.abs(tgt.my - cur.my) < 0.15;

    if (settled) {
      cur.rx = tgt.rx;
      cur.ry = tgt.ry;
      cur.mx = tgt.mx;
      cur.my = tgt.my;
      rafRef.current = null;
      return;
    }

    rafRef.current = requestAnimationFrame(stepTilt);
  }, []);

  const ensureLoop = useCallback(() => {
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(stepTilt);
    }
  }, [stepTilt]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const node = elRef.current;
      if (!node || reducedMotion) return;
      const rect = node.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      targetTiltRef.current = {
        mx: (x / rect.width) * 100,
        my: (y / rect.height) * 100,
        ry: (x / rect.width - 0.5) * 9.5,
        rx: (0.5 - y / rect.height) * 8.5,
      };
      ensureLoop();
    },
    [ensureLoop, reducedMotion],
  );

  const handleMouseLeave = useCallback(() => {
    targetTiltRef.current = { rx: 0, ry: 0, mx: 50, my: 50 };
    ensureLoop();
  }, [ensureLoop]);

  const spawnRipple = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (reducedMotion) return;
      const node = elRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
      const y = e.clientY ? e.clientY - rect.top : rect.height / 2;
      const size = Math.max(rect.width, rect.height) * 0.72;
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev, { id, x, y, size }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 680);
    },
    [reducedMotion],
  );

  const classes = [
    'clg-btn',
    `clg-btn--${variant}`,
    `clg-btn--${tone}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inner = (
    <>
      <span className="clg-sheen" aria-hidden="true" />
      {ripples.map((r) => (
        <span
          key={r.id}
          className="clg-ripple"
          aria-hidden="true"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
          }}
        />
      ))}
      <span className="clg-content">{children}</span>
    </>
  );

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, onClick, onMouseMove, onMouseLeave, ...anchorRest } = rest;
    return (
      <a
        ref={(node) => {
          elRef.current = node;
        }}
        href={href}
        aria-label={ariaLabel}
        className={classes}
        onMouseMove={(e) => {
          handleMouseMove(e);
          onMouseMove?.(e);
        }}
        onMouseLeave={(e) => {
          handleMouseLeave();
          onMouseLeave?.(e);
        }}
        onClick={(e) => {
          spawnRipple(e);
          onClick?.(e);
        }}
        {...anchorRest}
      >
        {inner}
      </a>
    );
  }

  const { type = 'button', onClick, onMouseMove, onMouseLeave, ...buttonRest } =
    rest as ButtonProps;

  return (
    <button
      ref={(node) => {
        elRef.current = node;
      }}
      type={type}
      aria-label={ariaLabel}
      className={classes}
      onMouseMove={(e) => {
        handleMouseMove(e);
        onMouseMove?.(e);
      }}
      onMouseLeave={(e) => {
        handleMouseLeave();
        onMouseLeave?.(e);
      }}
      onClick={(e) => {
        spawnRipple(e);
        onClick?.(e);
      }}
      {...buttonRest}
    >
      {inner}
    </button>
  );
};
