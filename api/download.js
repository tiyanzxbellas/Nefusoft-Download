// Kurir APK/IPA: mengambil file terbaru dari GitHub Releases lalu menyajikannya dari domain ini.
// Pengunjung tidak melihat alamat GitHub, dan file langsung terunduh sebagai .apk.
export const config = { runtime: 'edge' };

const OWNER = process.env.GH_OWNER || 'tiyanzxbellas';
const REPO = process.env.GH_REPO || 'Nefusoft-ANIME-V1.3';
const PLATFORMS = {
  android: {
    tag: process.env.GH_TAG || 'android-latest',
    asset: process.env.GH_ASSET || 'NefusoftAnime.apk',
    file: process.env.DOWNLOAD_FILENAME || 'NefusoftAnime.apk',
    type: 'application/vnd.android.package-archive',
  },
  ios: {
    tag: process.env.GH_IOS_TAG || 'ios-latest',
    asset: process.env.GH_IOS_ASSET || 'NefusoftAnime.ipa',
    file: process.env.DOWNLOAD_IOS_FILENAME || 'NefusoftAnime.ipa',
    type: 'application/octet-stream',
  },
};

export default async function handler(request) {
  const p = PLATFORMS[new URL(request.url).searchParams.get('p') === 'ios' ? 'ios' : 'android'];
  const ASSET_URL = `https://github.com/${OWNER}/${REPO}/releases/download/${p.tag}/${p.asset}`;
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
  out.set('Content-Type', p.type);
  out.set('Content-Disposition', `attachment; filename="${p.file}"`);
  for (const h of ['content-length', 'content-range', 'accept-ranges', 'last-modified']) {
    const v = upstream.headers.get(h);
    if (v) out.set(h, v);
  }
  out.set('Cache-Control', 'no-store'); // selalu versi terbaru
  return new Response(request.method === 'HEAD' ? null : upstream.body, { status: upstream.status, headers: out });
}
