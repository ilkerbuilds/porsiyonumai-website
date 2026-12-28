import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE_URL = 'https://porsiyonum.app';
const DIST_DIR = path.resolve('dist');
const SSR_DIR = path.resolve('dist-ssr');
const PUBLIC_DIR = path.resolve('public');

interface SsrEntry {
  getStaticRoutes: () => string[];
  renderRoute: (pathname: string) => { html: string; head: string };
}

function buildSitemapXml(routes: string[]): string {
  const lastmod = '2026-12-28';
  const urls = routes
    .map((route) => {
      const loc = `${SITE_URL}${route === '/' ? '/' : route}`;
      const priority =
        route === '/'
          ? '1.0'
          : route === '/kalori' || route.startsWith('/kalori/')
            ? '0.8'
            : route === '/nasil-hesapliyoruz' || route === '/sss'
              ? '0.7'
              : '0.4';
      const changefreq =
        route === '/' || route === '/kalori' ? 'weekly' : 'monthly';
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');
}

function buildRobotsTxt(): string {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html bulunamadı. Önce vite build çalıştırılmalı.');
  }

  const ssrEntryFile = fs
    .readdirSync(SSR_DIR)
    .find((file) => file.startsWith('entry-server') && /\.(js|mjs|cjs)$/.test(file));

  if (!ssrEntryFile) {
    throw new Error('dist-ssr içinde entry-server bundle bulunamadı.');
  }

  const ssrModule = (await import(
    pathToFileURL(path.join(SSR_DIR, ssrEntryFile)).href
  )) as SsrEntry;

  const template = fs.readFileSync(templatePath, 'utf-8');
  const routes = ssrModule.getStaticRoutes();

  for (const route of routes) {
    const { html, head } = ssrModule.renderRoute(route);
    const pageHtml = template
      .replace(
        /<!--app-head-start-->[\s\S]*?<!--app-head-end-->/,
        `<!--app-head-start-->\n    ${head}\n    <!--app-head-end-->`
      )
      .replace('<!--app-html-->', html);

    const outPath =
      route === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf-8');
    console.log(`Prerendered: ${route} -> ${path.relative(process.cwd(), outPath)}`);
  }

  const sitemapXml = buildSitemapXml(routes);
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  const robotsTxt = buildRobotsTxt();
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf-8');

  // Geçici SSR çıktısını temizle
  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.log(`Generated sitemap.xml (${routes.length} routes) and robots.txt`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
