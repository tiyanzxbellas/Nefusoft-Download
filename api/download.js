// Kurir APK: mengambil APK terbaru dari GitHub Releases lalu menyajikannya dari domain ini.
// Pengunjung tidak melihat alamat GitHub, dan file langsung terunduh sebagai .apk.
export const config = { runtime: 'edge' };

const OWNER = process.env.GH_OWNER || 'tiyanzxbellas';
const REPO = process.env.GH_REPO || 'Nefusoft-ANIME-V1.3';
const TAG = process.env.GH_TAG || 'android-latest';
const ASSET = process.env.GH_ASSET || 'NefusoftAnime.apk';
const FILENAME = process.env.DOWNLOAD_FILENAME || 'NefusoftAnime.apk';
const ASSET_URL = `https://github.com/${OWNER}/${REPO}/releases/download/${TAG}/${ASSET}`;

export default async function handler(request) {
  const headers = new Headers({ 'User-Agent': 'nefusoft-download' });
  const range = request.headers.get('range');
  if (range) headers.set('range', range); // dukung lanjut/unduh terputus

  let upstream;
  try {
    upstream = await fetch(ASSET_URL, { method: request.method === 'HEAD' ? 'HEAD' : 'GET', headers, redirect: 'follow' });
  } catch (e) {
    return new Response('Server unduhan sedang bermasalah. Coba lagi sebentar.', { status: 502 });
  }
  if (!upstream.ok && upstream.status !== 206) {
    return new Response('File aplikasi belum tersedia. Coba lagi nanti.', { status: 502 });
  }

  const out = new Headers();
  out.set('Content-Type', 'application/vnd.android.package-archive');
  out.set('Content-Disposition', `attachment; filename="${FILENAME}"`);
  for (const h of ['content-length', 'content-range', 'accept-ranges', 'last-modified']) {
    const v = upstream.headers.get(h);
    if (v) out.set(h, v);
  }
  out.set('Cache-Control', 'no-store'); // selalu versi terbaru
  return new Response(request.method === 'HEAD' ? null : upstream.body, { status: upstream.status, headers: out });
}
