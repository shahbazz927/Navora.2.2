import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {
  buildCareerDetailSeo,
  buildCourseDetailSeo,
  buildRouteJsonLd,
  buildSkillDetailSeo,
  NOT_FOUND_SEO,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_URL,
  OG_IMAGE_WIDTH,
  PRIVATE_ROUTE_SEO,
  SITE_LOCALE,
  SITE_NAME,
  STATIC_PUBLIC_SEO,
  universitySeoFromRecord,
  type RouteSeoMeta,
} from './src/lib/seo.ts';
import {UNIVERSITIES} from './src/data/studyAbroad.js';
import {SKILL_PROFILES} from './src/data/skillTaxonomy.ts';
import {DEGREE_CATALOG} from './src/lib/degreeCatalog.ts';
import {renderPrerenderedBody} from './src/lib/prerender.ts';
import {buildSitemapXml} from './src/lib/sitemap.ts';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function moveBundledStylesheetBeforeScripts(html: string): string {
  const stylesheet = html.match(
    /<link\b(?=[^>]*\brel="stylesheet")(?=[^>]*\bhref="\/assets\/[^"]+\.css")[^>]*>/i,
  );
  if (!stylesheet) {
    throw new Error('Built application stylesheet link not found in dist/index.html');
  }

  const htmlWithoutStylesheet = html.replace(stylesheet[0], '');
  const firstScriptIndex = htmlWithoutStylesheet.search(/<script\b/i);
  if (firstScriptIndex < 0) {
    throw new Error('Script tag not found in dist/index.html');
  }

  return [
    htmlWithoutStylesheet.slice(0, firstScriptIndex),
    `${stylesheet[0]}\n    `,
    htmlWithoutStylesheet.slice(firstScriptIndex),
  ].join('');
}

function renderSeoHeadBlock(meta: RouteSeoMeta): string {
  const lines = [
    `<title>${escapeHtmlText(meta.title)}</title>`,
    `    <meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
    `    <meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />`,
  ];
  if (!meta.robots.startsWith('noindex') && meta.canonicalUrl) {
    lines.push(`    <link rel="canonical" href="${escapeHtmlAttr(meta.canonicalUrl)}" />`);
  }
  lines.push(
    `    <meta property="og:title" content="${escapeHtmlAttr(meta.ogTitle)}" />`,
    `    <meta property="og:description" content="${escapeHtmlAttr(meta.ogDescription)}" />`,
    `    <meta property="og:type" content="${escapeHtmlAttr(meta.ogType)}" />`,
    `    <meta property="og:url" content="${escapeHtmlAttr(meta.ogUrl)}" />`,
    `    <meta property="og:image" content="${escapeHtmlAttr(OG_IMAGE_URL)}" />`,
    `    <meta property="og:image:width" content="${escapeHtmlAttr(OG_IMAGE_WIDTH)}" />`,
    `    <meta property="og:image:height" content="${escapeHtmlAttr(OG_IMAGE_HEIGHT)}" />`,
    `    <meta property="og:image:alt" content="${escapeHtmlAttr(OG_IMAGE_ALT)}" />`,
    `    <meta property="og:site_name" content="${escapeHtmlAttr(SITE_NAME)}" />`,
    `    <meta property="og:locale" content="${escapeHtmlAttr(SITE_LOCALE)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtmlAttr(meta.twitterTitle)}" />`,
    `    <meta name="twitter:description" content="${escapeHtmlAttr(meta.twitterDescription)}" />`,
    `    <meta name="twitter:image" content="${escapeHtmlAttr(OG_IMAGE_URL)}" />`,
    `    <meta name="twitter:image:alt" content="${escapeHtmlAttr(OG_IMAGE_ALT)}" />`,
  );
  return lines.join('\n');
}

function transformRouteHtml(
  baseHtml: string,
  seoBlockRegex: RegExp,
  routePath: string,
  meta: RouteSeoMeta,
): string {
  let html = baseHtml
    .replace(seoBlockRegex, () => renderSeoHeadBlock(meta))
    .replace(
      /<div id="root">\s*<\/div>/,
      () => `<div id="root">${renderPrerenderedBody(routePath)}</div>`,
    );

  if (meta.robots === 'noindex, nofollow') {
    html = html.replace(
      /\s*<script type="application\/ld\+json" id="navora-site-jsonld">[\s\S]*?<\/script>/,
      '',
    );
  }

  const jsonLd = buildRouteJsonLd(meta);
  if (jsonLd) {
    const json = JSON.stringify(jsonLd).replace(/</g, '\\u003c');
    html = html.replace(
      '</head>',
      `    <script type="application/ld+json" id="navora-route-jsonld">${json}</script>\n  </head>`,
    );
  }

  return html;
}

function writePrerenderedRouteHtml(
  distDir: string,
  baseHtml: string,
  seoBlockRegex: RegExp,
  routePath: string,
  meta: RouteSeoMeta,
): void {
  const cleanRoute = routePath.replace(/^\/+|\/+$/g, '');
  const targetDir = path.join(distDir, cleanRoute);
  fs.mkdirSync(targetDir, {recursive: true});
  const html = transformRouteHtml(baseHtml, seoBlockRegex, routePath, meta);
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

export default defineConfig(() => {
  return {
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds, and emits static route HTML with accurate SEO/OG tags.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const rootDir = import.meta.dirname;
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const baseIndexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(baseIndexPath)) {
            return;
          }
          const builtHtml = fs.readFileSync(baseIndexPath, 'utf8');
          const baseHtml = moveBundledStylesheetBeforeScripts(builtHtml);
          if (baseHtml !== builtHtml) {
            fs.writeFileSync(baseIndexPath, baseHtml, 'utf8');
          }
          const seoBlockRegex =
            /<title>[\s\S]*?<meta\s+name="twitter:image:alt"[^>]*\/?>/;
          if (!seoBlockRegex.test(baseHtml)) {
            throw new Error('SEO meta block marker not found in built dist/index.html');
          }

          for (const [routePath, meta] of Object.entries(STATIC_PUBLIC_SEO)) {
            writePrerenderedRouteHtml(distDir, baseHtml, seoBlockRegex, routePath, meta);
          }

          for (const [routePath, meta] of Object.entries(PRIVATE_ROUTE_SEO)) {
            writePrerenderedRouteHtml(distDir, baseHtml, seoBlockRegex, routePath, meta);
          }

          for (const degree of DEGREE_CATALOG) {
            const meta = buildCourseDetailSeo(degree);
            writePrerenderedRouteHtml(
              distDir,
              baseHtml,
              seoBlockRegex,
              degree.path,
              meta,
            );
          }

          const qbPath = path.resolve(rootDir, 'src/data/questionBank.json');
          if (fs.existsSync(qbPath)) {
            const qb = JSON.parse(fs.readFileSync(qbPath, 'utf8')) as {
              degrees: Array<{id: string; name: string}>;
              jobLibrary: Array<{
                id: string;
                degree_id: string;
                role: string;
                sector: string;
                min_year: string;
                salary_lpa: string | [number, number];
              }>;
            };
            const degreeMap = new Map(qb.degrees.map((d) => [d.id, d.name]));
            for (const job of qb.jobLibrary) {
              const meta = buildCareerDetailSeo(job, degreeMap.get(job.degree_id));
              writePrerenderedRouteHtml(
                distDir,
                baseHtml,
                seoBlockRegex,
                `/careers/${job.id}`,
                meta,
              );
            }
          }

          for (const skill of SKILL_PROFILES) {
            const meta = buildSkillDetailSeo({
              id: skill.id,
              name: skill.name,
              category: skill.category,
              definition: skill.definition,
            });
            writePrerenderedRouteHtml(
              distDir,
              baseHtml,
              seoBlockRegex,
              `/skills/${skill.id}`,
              meta,
            );
          }

          for (const uni of UNIVERSITIES) {
            const meta = universitySeoFromRecord(uni);
            writePrerenderedRouteHtml(
              distDir,
              baseHtml,
              seoBlockRegex,
              `/study-abroad/universities/${uni.id}`,
              meta,
            );
          }

          fs.writeFileSync(
            path.join(distDir, '404.html'),
            transformRouteHtml(baseHtml, seoBlockRegex, '/404', NOT_FOUND_SEO),
            'utf8',
          );

          fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(), 'utf8');
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined;
            if (id.includes('@supabase/')) return 'supabase-vendor';
            if (id.includes('lucide-react')) return 'icons-vendor';
            if (id.includes('/react-dom/') || id.includes('/react/') || id.includes('react-router')) {
              return 'react-vendor';
            }
            return undefined;
          },
        },
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
