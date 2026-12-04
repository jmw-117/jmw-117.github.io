const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createRequire } = require('node:module');

const root = path.resolve(__dirname, '..');
const resolveFrom = process.env.JW_BUILD_MODULES ? createRequire(path.resolve(process.env.JW_BUILD_MODULES, '../package.json')) : require;
const React = resolveFrom('react');
const { renderToStaticMarkup } = resolveFrom('react-dom/server');
const ts = resolveFrom('typescript');
const content = require('../lib/site-content.json');
const articles = require('../lib/insights.json');
const out = path.join(root, 'dist');
const css = fs.readFileSync(path.join(root, 'app/globals.css'), 'utf8');
const views = new Map();

// Compile only the local TSX views used by the static renderer; JSON and packages use Node's resolver.
function loadView(filename) {
  if (views.has(filename)) return views.get(filename);
  const localRequire = createRequire(filename);
  const result = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { jsx: ts.JsxEmit.React, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2018, esModuleInterop: true },
    fileName: filename, reportDiagnostics: true,
  });
  const errors = (result.diagnostics || []).filter(d => d.category === ts.DiagnosticCategory.Error);
  if (errors.length) throw new Error(errors.map(d => ts.flattenDiagnosticMessageText(d.messageText, '\n')).join('\n'));
  const context = { exports: {}, React, Date, require(request) {
    if (request.startsWith('.') && !path.extname(request)) {
      const view = path.resolve(path.dirname(filename), request + '.tsx');
      if (fs.existsSync(view)) return loadView(view);
    }
    return localRequire(request);
  }};
  vm.runInNewContext(result.outputText, context, { filename });
  views.set(filename, context.exports);
  return context.exports;
}

const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const routes = [];
function writePage({route, title, description, image, imageAlt, type, body}) {
  const canonical = content.origin + route;
  const html = `<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)}</title><meta name="description" content="${escape(description)}">
<link rel="canonical" href="${canonical}"><meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}"><meta property="og:type" content="${type}">
<meta property="og:url" content="${canonical}"><meta property="og:locale" content="en_GB">
<meta property="og:image" content="${content.origin}${image}"><meta property="og:image:alt" content="${escape(imageAlt)}">
<meta name="twitter:card" content="${type === 'article' ? 'summary_large_image' : 'summary'}"><meta name="theme-color" content="#0e1828">
<link rel="icon" href="/favicon.svg"><style>${css}</style><script src="/resume.js" defer></script></head><body>${renderToStaticMarkup(body)}</body></html>`;
  const directory = path.join(out, route);
  fs.mkdirSync(directory, {recursive:true});
  fs.writeFileSync(path.join(directory, 'index.html'), html);
  routes.push(canonical);
}

const Home = loadView(path.join(root, 'app/page.tsx')).default;
const { InsightPage, articlePath } = loadView(path.join(root, 'components/resume/insights.tsx'));
writePage({route:'/', title:content.title, description:content.description, image:'/john-wilson.jpg', imageAlt:content.name, type:'website', body:React.createElement(Home)});
for (const article of articles) {
  writePage({route:articlePath(article.slug), title:article.title + ' | John Wilson', description:article.summary,
    image:'/editorial/' + article.art + '-1024.webp', imageAlt:article.alt, type:'article', body:React.createElement(InsightPage, {article})});
}
const assets = ['favicon.svg', 'iris.jpg', 'seb.jpg', 'imbalance.png', 'staffordshire-2.png', 'John_Wilson_CV.pdf', 'john-wilson.jpg', 'compass-profile.webp', 'resume.js', 'compass-assessment.mp4', 'compass-profile-mobile.webp', '_headers'];
for (const file of assets) fs.copyFileSync(path.join(root, 'public', file), path.join(out, file));
fs.cpSync(path.join(root, 'public/editorial'), path.join(out, 'editorial'), {recursive:true});
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${content.origin}/sitemap.xml\n`);
fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(url => '<url><loc>' + escape(url) + '</loc></url>').join('')}</urlset>\n`);
console.log(`Built ${routes.length} static pages in dist/.`);
