import React from 'react';

type LogoMarkProps = { size?: number; className?: string };

/**
 * LogiCore symbol. Lines follow the text colour so it works on light and dark;
 * the signal line uses --mark-accent.
 */
export const LogoMark: React.FC<LogoMarkProps> = ({ size = 28, className }) => (
  <svg viewBox="14 6 172 188" width={size} height={size} className={className} fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth={15}>
      <path d="M100.00 20.00 L30.72 60.00 L30.72 140.00 L100.00 180.00 L169.28 140.00 L169.28 104.00" />
      <path d="M127.71 36.00 L58.43 76.00 L58.43 124.00 L100.00 148.00 L141.57 124.00" />
    </g>
    <circle cx={127.71} cy={36} r={12.9} fill="currentColor" />
    <g style={{ color: 'var(--mark-accent, #35d0ff)' }} fill="currentColor">
      <path d="M100.00 100.00 L169.28 60.00" stroke="currentColor" strokeWidth={15} />
      <circle cx={100} cy={100} r={12.9} />
      <circle cx={169.28} cy={60} r={12.9} />
    </g>
  </svg>
);
