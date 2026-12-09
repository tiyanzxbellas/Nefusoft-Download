// Info rilis terbaru (versi, ukuran, tanggal) untuk ditampilkan di halaman.
// Tidak memakai API GitHub (ada batas akses); cukup membaca file rilis: version.txt + header file aplikasi.
export const config = { runtime: 'edge' };

const OWNER = process.env.GH_OWNER || 'tiyanzxbellas';
const REPO = process.env.GH_REPO || 'Nefusoft-ANIME-V1.3';
const PLATFORMS = {
  android: { tag: process.env.GH_TAG || 'android-latest', asset: process.env.GH_ASSET || 'NefusoftAnime.apk' },
  ios: { tag: process.env.GH_IOS_TAG || 'ios-latest', asset: process.env.GH_IOS_ASSET || 'NefusoftAnime.ipa' },
};

const json = (body) => new Response(JSON.stringify(body), {
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' },
});
const H = { 'User-Agent': 'nefusoft-download' };

export default async function handler(request) {
  const { tag, asset } = PLATFORMS[new URL(request.url).searchParams.get('p') === 'ios' ? 'ios' : 'android'];
  const base = `https://github.com/${OWNER}/${REPO}/releases/download/${tag}`;
  try {
    const [v, head] = await Promise.all([
      fetch(`${base}/version.txt`, { headers: H, redirect: 'follow' }).then((r) => (r.ok ? r.text() : null)).catch(() => null),
      fetch(`${base}/${asset}`, { method: 'HEAD', headers: H, redirect: 'follow' }),
    ]);
    if (head.ok) {
      const version = v && /^[0-9][0-9.]*$/.test(v.trim()) ? v.trim() : null;
      return json({ ok: true, version, size: Number(head.headers.get('content-length')) || null, updated: head.headers.get('last-modified') });
    }
  } catch (e) { /* abaikan */ }
  return json({ ok: false });
}
