import { focusPos } from '@/app/_lib/focus';
import FallbackImg from './FallbackImg';
// Robot haberinin görseli: kutuyu tam doldurur (odak biraz yukarıda). Örnek içerikte normal görsel.

export function isLive(item: unknown): boolean {
  return !!item && typeof item === 'object' && (item as { live?: boolean }).live === true;
}

export default function LiveImg({ src, alt, live, className = '' }: { src: string; alt: string; live?: boolean; className?: string }) {
  if (!live) return <FallbackImg src={src} alt={alt} className={className} />;
  return <FallbackImg src={src} alt={alt} referrerPolicy="no-referrer" style={focusPos(src)} className={`${className.replace(/\bobject-top\b/, '')} object-[center_30%]`} />;
}
