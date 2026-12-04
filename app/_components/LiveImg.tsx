// Uzun/dikey kutularda robot haberinin yatay fotoğrafı kesilmesin:
// fotoğrafın tamamı ortada, arkası aynı fotoğrafın bulanık hali. Örnek içerikte normal görsel kalır.

export function isLive(item: unknown): boolean {
  return !!item && typeof item === 'object' && (item as { live?: boolean }).live === true;
}

export default function LiveImg({ src, alt, live, className = '' }: { src: string; alt: string; live?: boolean; className?: string }) {
  if (!live) return <img src={src} alt={alt} className={className} />;
  // className'deki boyut sınıfları dış kutuya, görünüm sınıfları içteki görsele
  const sizing = className.split(/\s+/).filter((c) => /^(lg:|sm:|md:)?(w-|h-|max-|min-|aspect-|rounded|flex-shrink|shadow)/.test(c)).join(' ');
  const look = className.split(/\s+/).filter((c) => /^group-hover:|^transition|^duration/.test(c)).join(' ');
  return (
    <div className={`relative overflow-hidden ${sizing}`}>
      <img src={src} alt="" aria-hidden="true" referrerPolicy="no-referrer" className="absolute inset-0 w-full h-full object-cover scale-125 blur-xl opacity-80" />
      <div className="absolute inset-0 bg-black/25" />
      <img src={src} alt={alt} referrerPolicy="no-referrer" className={`relative w-full h-full object-contain ${look}`} />
    </div>
  );
}
