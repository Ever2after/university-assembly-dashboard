import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import './public/initial-data.js';
import { fetchDashboard, requestText } from './lib/source.mjs';
import { instagramConfig, refreshInstagram } from './lib/instagram.mjs';

const output = new URL('./dist/', import.meta.url);

async function publishedAccounts(baseUrl) {
  if (!baseUrl) return {};
  try {
    const root = baseUrl.replace(/\/+$/, '') + '/';
    const url = new URL('dashboard.json', root);
    const previous = JSON.parse(await requestText(url, { Accept: 'application/json' }));
    return previous.instagramEnabled ? previous.accounts ?? {} : {};
  } catch {
    return {};
  }
}

const lastAttempt = new Date().toISOString();
const rows = await fetchDashboard();
const lastSuccess = new Date().toISOString();
const instagram = instagramConfig();
const snapshot = {
  version: globalThis.ASSEMBLY_SNAPSHOT.version,
  mode: 'pages',
  rows,
  lastAttempt,
  lastSuccess,
  instagramEnabled: Boolean(instagram),
  accounts: {},
};

if (instagram) {
  const previous = await publishedAccounts(process.env.PAGES_BASE_URL);
  snapshot.accounts = await refreshInstagram(rows, instagram, previous);
  snapshot.instagramCheckedAt = new Date().toISOString();
}

await mkdir(output, { recursive: true });
const data = JSON.stringify(snapshot);
await Promise.all([
  ...['index.html', 'styles.css', 'app.js'].map(name =>
    copyFile(new URL('./public/' + name, import.meta.url), new URL(name, output))),
  writeFile(new URL('dashboard.json', output), data + '\n'),
  writeFile(new URL('initial-data.js', output), 'globalThis.ASSEMBLY_SNAPSHOT = ' + data + ';\n'),
]);
console.log('[Pages]', lastSuccess, rows.length + '개 대학·캠퍼스');
