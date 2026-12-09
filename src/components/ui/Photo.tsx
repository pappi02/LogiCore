import React from 'react';
import type { StockPhoto } from '../../data/site';
import { unsplashUrl } from '../../data/site';
import styles from './Photo.module.css';

interface PhotoProps {
  photo: StockPhoto;
  /** Rendered width in px at desktop, used to pick sizes. */
  width?: number;
  ratio?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/** Responsive Unsplash photo with a soft placeholder while it loads. */
export const Photo: React.FC<PhotoProps> = ({
  photo,
  width = 800,
  ratio = '4 / 3',
  className = '',
  priority = false,
  sizes = '(max-width: 900px) 100vw, 50vw',
}) => {
  const widths = [Math.round(width / 2), width, Math.round(width * 1.5), width * 2];
  return (
    <div className={`${styles.frame} ${className}`} style={{ aspectRatio: ratio }}>
      <img
        src={unsplashUrl(photo.id, width)}
        srcSet={widths.map((w) => `${unsplashUrl(photo.id, w)} ${w}w`).join(', ')}
        sizes={sizes}
        alt={photo.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={styles.img}
      />
    </div>
  );
};
