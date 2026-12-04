// Bir görselin genişliğini, dosyanın yalnızca başını okuyarak bulur (JPEG, PNG, GIF, WebP).
// Bulamazsa 0 döner. Sitedeki app/_lib/imageSize.ts ile aynı mantık.

export function parseWidth(b) {
  if (!b || b.length < 30) return 0;
  // PNG
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return (b[16] << 24) | (b[17] << 16) | (b[18] << 8) | b[19];
  // GIF
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46) return b[6] | (b[7] << 8);
  // WebP
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) {
    const chunk = String.fromCharCode(b[12], b[13], b[14], b[15]);
    if (chunk === 'VP8 ') return (b[26] | (b[27] << 8)) & 0x3fff;
    if (chunk === 'VP8L') return 1 + (b[21] | ((b[22] & 0x3f) << 8));
    if (chunk === 'VP8X') return 1 + (b[24] | (b[25] << 8) | (b[26] << 16));
    return 0;
  }
  // JPEG: SOF işaretini ara
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) {
        i++;
        continue;
      }
      const m = b[i + 1];
      const len = (b[i + 2] << 8) | b[i + 3];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return (b[i + 7] << 8) | b[i + 8];
      if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) {
        i += 2;
        continue;
      }
      i += 2 + len;
    }
  }
  return 0;
}

export async function imageWidth(url, timeout = 8000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeout);
  try {
    const res = await fetch(url, { headers: { range: 'bytes=0-131071' }, signal: ctrl.signal });
    if (!res.ok || !res.body) return 0;
    const reader = res.body.getReader();
    const chunks = [];
    let size = 0;
    while (size < 262144) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      size += value.length;
      const w = parseWidth(Buffer.concat(chunks));
      if (w) {
        reader.cancel().catch(() => {});
        return w;
      }
    }
    reader.cancel().catch(() => {});
    return parseWidth(Buffer.concat(chunks));
  } catch {
    return 0;
  } finally {
    clearTimeout(t);
  }
}

// Genişlik + dosya boyutu; manşete uygun mu (en az 900 px ve bulanık değil)
export async function isSharpImage(url, timeout = 8000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeout);
  try {
    const res = await fetch(url, { headers: { range: 'bytes=0-131071' }, signal: ctrl.signal });
    if (!res.ok || !res.body) return false;
    const total = Number((res.headers.get('content-range') || '').split('/')[1]) || Number(res.headers.get('content-length')) || 0;
    const buf = Buffer.from(await res.arrayBuffer());
    const width = parseWidth(buf);
    const bytes = total || buf.length;
    if (width < 900) return false;
    return bytes >= Math.round(70000 * (width / 1200) ** 2);
  } catch {
    return false;
  } finally {
    clearTimeout(t);
  }
}
