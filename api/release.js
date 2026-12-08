// Info rilis terbaru (versi, ukuran, tanggal) untuk ditampilkan di halaman.
export const config = { runtime: 'edge' };

const OWNER = process.env.GH_OWNER || 'tiyanzxbellas';
const REPO = process.env.GH_REPO || 'Nefusoft-ANIME-V1.3';
const TAG = process.env.GH_TAG || 'android-latest';
const ASSET = process.env.GH_ASSET || 'NefusoftAnime.apk';

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' },
});

export default async function handler() {
  const h = { 'User-Agent': 'nefusoft-download', Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`; // opsional, menaikkan batas API
  try {
    const r = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/releases/tags/${TAG}`, { headers: h });
    if (r.ok) {
      const j = await r.json();
      const a = (j.assets || []).find((x) => x.name === ASSET);
      if (a) {
        const m = /versionName=([0-9.]+)/.exec(j.body || '');
        return json({ ok: true, version: m ? m[1] : null, size: a.size, updated: a.updated_at, downloads: a.download_count });
      }
    }
  } catch (e) { /* lanjut ke cadangan */ }
  // Cadangan: ambil ukuran & tanggal dari header file (tidak terkena batas API)
  try {
    const r = await fetch(`https://github.com/${OWNER}/${REPO}/releases/download/${TAG}/${ASSET}`, { method: 'HEAD', redirect: 'follow', headers: { 'User-Agent': 'nefusoft-download' } });
    if (r.ok) return json({ ok: true, version: null, size: Number(r.headers.get('content-length')) || null, updated: r.headers.get('last-modified'), downloads: null });
  } catch (e) { /* abaikan */ }
  return json({ ok: false }, 200);
}
