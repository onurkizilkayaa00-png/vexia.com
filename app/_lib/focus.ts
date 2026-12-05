// Görsel odak noktası: robot yüzün yerini bulur, adresin sonuna "#f=x,y" olarak eklenir.
// (# sonrası sunucuya gitmez; görsel aynı kalır.) Kutular görseli bu noktaya göre kırpar.

export function withFocus(src: string, x: number, y: number): string {
  return `${src.split('#')[0]}#f=${Math.round(x * 100)},${Math.round(y * 100)}`;
}

// Odak varsa object-position stili (yoksa undefined: sınıftaki varsayılan geçerli olur)
export function focusPos(src?: string): { objectPosition: string } | undefined {
  const m = src?.match(/#f=(\d{1,3}),(\d{1,3})$/);
  if (!m) return undefined;
  const x = Math.min(100, +m[1]);
  // Yüz kutunun üst üçte birinde kalsın (dikey kırpmada başın üstü kesilmesin)
  const y = Math.max(0, Math.min(100, +m[2] - 8));
  return { objectPosition: `${x}% ${y}%` };
}
