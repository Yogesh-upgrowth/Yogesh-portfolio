/**
 * Tells Bing and the other IndexNow search engines which pages changed, so
 * they do not wait for the next crawl. .github/workflows/indexnow.yml runs it
 * after each production deploy.
 *
 * The key is public by design: the engines check it against the file of the
 * same name in client/public/.
 */
const SITE = "https://pmyogesh.com";
const KEY = "f32dda2e02d34aa252726003f8e414de";
const DAYS = 2;

/** The site's bot protection sometimes refuses an automated request once. */
async function readSitemap(attempts = 4) {
  for (let i = 1; ; i++) {
    const response = await fetch(`${SITE}/sitemap.xml`);
    if (response.ok) return response.text();
    if (i === attempts) throw new Error(`sitemap.xml returned ${response.status} ${attempts} times`);
    await new Promise((resolve) => setTimeout(resolve, i * 10_000));
  }
}

const sitemap = await readSitemap();

const since = new Date(Date.now() - DAYS * 86_400_000).toISOString().slice(0, 10);
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)]
  .filter(([, , lastmod]) => lastmod >= since)
  .map(([, loc]) => loc);

if (urlList.length === 0) {
  console.log(`No page changed since ${since}.`);
} else {
  const result = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
  });
  if (!result.ok) throw new Error(`IndexNow returned ${result.status}: ${await result.text()}`);
  console.log(`Submitted ${urlList.length} pages changed since ${since}.`);
}
