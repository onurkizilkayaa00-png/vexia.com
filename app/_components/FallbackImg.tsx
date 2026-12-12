'use client';
import { useState, type CSSProperties } from 'react';

// Görsel yüklenemezse boş gri kutu yerine sitenin V işareti gösterilir.
export default function FallbackImg({ src, alt, className = '', style, referrerPolicy }: { src: string; alt: string; className?: string; style?: CSSProperties; referrerPolicy?: 'no-referrer' }) {
  const [bad, setBad] = useState(false);
  if (bad || !src) {
    return (
      <span className={`${className} flex items-center justify-center bg-gray-100`} role="img" aria-label={alt}>
        <img src="/logo-v.png" alt="" className="w-10 h-auto opacity-40" />
      </span>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} style={style} referrerPolicy={referrerPolicy} onError={() => setBad(true)} onLoad={(e) => { if (e.currentTarget.naturalWidth < 8) setBad(true); }} />;
}
