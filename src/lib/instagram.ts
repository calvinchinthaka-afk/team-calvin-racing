// Pulls the latest Instagram reels at build time, so the site never looks stale.
//
// Needs an Instagram API (Instagram Login) long-lived access token in the INSTAGRAM_TOKEN
// environment variable (Cloudflare Pages: Settings → Variables; GitHub: repo secret).
// The site rebuilds daily (see .github/workflows), which re-fetches the reels.
// Without a token — or if Instagram is down — the Markdown reels in src/content/media are used instead.

export interface Reel { title: string; url: string; platform: 'instagram'; date: Date }

export async function getLatestInstagramReels(limit = 3): Promise<Reel[] | null> {
  const token = import.meta.env.INSTAGRAM_TOKEN ?? process.env.INSTAGRAM_TOKEN;
  if (!token) return null;
  try {
    const fields = 'id,media_type,media_product_type,permalink,caption,timestamp';
    const res = await fetch(`https://graph.instagram.com/me/media?fields=${fields}&limit=30&access_token=${token}`);
    if (!res.ok) throw new Error(`Instagram API ${res.status}`);
    const { data } = (await res.json()) as {
      data: { media_type: string; media_product_type?: string; permalink: string; caption?: string; timestamp: string }[];
    };
    const reels = data
      .filter((m) => m.media_product_type === 'REELS' || m.media_type === 'VIDEO')
      .slice(0, limit)
      .map((m) => ({
        title: (m.caption ?? 'Latest reel').split('\n')[0].slice(0, 80),
        url: m.permalink,
        platform: 'instagram' as const,
        date: new Date(m.timestamp),
      }));
    return reels.length ? reels : null;
  } catch (err) {
    console.warn('[instagram] could not fetch reels, using Markdown fallback:', (err as Error).message);
    return null;
  }
}
