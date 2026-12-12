'use client';
import { useEffect, useState } from 'react';

// Biyografi detay fotoğrafı: kapak dikey olabilir ama detayda yatay bir fotoğraf kullanılır.
// Kapak dikeyse Wikipedia'daki o kişinin sayfasından, adı dosya adında geçen yatay bir fotoğraf aranır.
// Bulunamazsa dikey fotoğraf yüzü görünecek şekilde (üstten) kırpılır.
export default function BioHero({ src, alt, name, wiki }: { src: string; alt: string; name: string; wiki?: string }) {
  const [img, setImg] = useState(src);
  const [portrait, setPortrait] = useState(false);

  useEffect(() => {
    setImg(src);
    setPortrait(false);
  }, [src]);

  const onLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const el = e.currentTarget;
    if (img !== src || el.naturalHeight < el.naturalWidth * 0.85) return;
    setPortrait(true);
    const m = (wiki || '').match(/^https?:\/\/([a-z-]+)\.wikipedia\.org\/wiki\/([^?#]+)/);
    if (!m) return;
    const last = name.split(/\s+/).pop()!.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const api = `https://${m[1]}.wikipedia.org/w/api.php?action=query&generator=images&titles=${m[2]}&gimlimit=40&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1400&format=json&origin=*`;
    fetch(api)
      .then((r) => r.json())
      .then((d) => {
        const pages: any[] = Object.values(d?.query?.pages || {});
        const hit = pages
          .map((p) => ({ t: String(p.title || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''), i: p.imageinfo?.[0] }))
          .filter((x) => x.i && x.i.mime === 'image/jpeg' && x.i.width >= 1000 && x.i.width / x.i.height >= 1.35 && x.i.width / x.i.height <= 2.2 && x.t.includes(last) && !/logo|signature|autograph|map|flag|poster|cover/.test(x.t))
          .sort((a, b) => b.i.width - a.i.width)[0];
        if (hit) {
          setImg(hit.i.thumburl || hit.i.url);
          setPortrait(false);
        }
      })
      .catch(() => {});
  };

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={img} alt={alt} width={993} height={442} referrerPolicy="no-referrer" onLoad={onLoad} className={`w-full h-full object-cover ${portrait ? 'object-top' : 'object-center'}`} />
  );
}
