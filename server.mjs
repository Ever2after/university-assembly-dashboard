import { createServer } from 'node:http';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import './public/initial-data.js';
import { fetchDashboard } from './lib/source.mjs';
import { instagramConfig, refreshInstagram } from './lib/instagram.mjs';

const interval = 10 * 60 * 1000;
const isoNow = () => new Date().toISOString();
const nextSlot = (now = Date.now()) => (Math.floor(now / interval) + 1) * interval;
const cacheDirectory = new URL('./.cache/', import.meta.url);
const cacheFile = new URL('state.json', cacheDirectory);
const instagram = instagramConfig();
const initial = globalThis.ASSEMBLY_SNAPSHOT;

async function loadCache() {
  try {
    const data = JSON.parse(await readFile(cacheFile, 'utf8'));
    if (data.version === initial.version && Array.isArray(data.rows) &&
        Date.parse(data.lastSuccess) >= Date.parse(initial.lastSuccess)) return data;
  } catch (error) {
    if (error.code !== 'ENOENT') console.warn('저장한 집계 데이터를 읽을 수 없습니다.');
  }
  return initial;
}

let state = {
  ...await loadCache(),
  error: null,
  instagramEnabled: Boolean(instagram),
};
let pending;

async function store(snapshot) {
  await mkdir(cacheDirectory, { recursive: true });
  const temporary = new URL('state.' + process.pid + '.tmp', cacheDirectory);
  await writeFile(temporary, JSON.stringify(snapshot));
  await rename(temporary, cacheFile);
}

async function refresh() {
  state = { ...state, lastAttempt: isoNow() };
  try {
    const rows = await fetchDashboard();
    state = { ...state, rows, lastSuccess: isoNow(), error: null };
    console.log('[집계]', state.lastSuccess, rows.length + '개 대학·캠퍼스');
    await store(state).catch(error => console.warn('[저장]', error.code));
  } catch (error) {
    state = { ...state, error: '공개 집계 원본을 불러오지 못했습니다. 마지막 확보 데이터를 표시합니다.' };
    console.warn('[집계]', error.message);
  }

  if (instagram) {
    const accounts = await refreshInstagram(state.rows, instagram, state.accounts);
    state = { ...state, accounts, instagramCheckedAt: isoNow() };
    await store(state).catch(error => console.warn('[저장]', error.code));
  }
}

function runRefresh() {
  pending ??= refresh().finally(() => { pending = undefined; });
  return pending;
}

function schedule() {
  setTimeout(() => {
    schedule();
    void runRefresh();
  }, nextSlot() - Date.now());
}

const assets = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ['/app.js', ['app.js', 'text/javascript; charset=utf-8']],
  ['/initial-data.js', ['initial-data.js', 'text/javascript; charset=utf-8']],
  ['/favicon.ico', null],
]);

const server = createServer(async (request, response) => {
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'no-referrer');
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  const path = request.url.split('?')[0];
  if (path === '/api/dashboard') {
    response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    const { accounts, ...publicState } = state;
    const body = {
      ...publicState,
      accounts: instagram ? accounts : {},
      nextCheck: new Date(nextSlot()).toISOString(),
      refreshing: Boolean(pending),
    };
    response.end(request.method === 'HEAD' ? undefined : JSON.stringify(body));
    return;
  }

  const asset = assets.get(path);
  if (!asset) {
    response.writeHead(assets.has(path) ? 204 : 404).end();
    return;
  }
  try {
    const [filename, type] = asset;
    const content = await readFile(new URL('./public/' + filename, import.meta.url));
    response.writeHead(200, {
      'Content-Type': type,
      'Content-Security-Policy': "default-src 'self'; style-src 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'",
    });
    response.end(request.method === 'HEAD' ? undefined : content);
  } catch {
    response.writeHead(500).end();
  }
});

const port = Number(process.env.PORT ?? 4173);
const host = process.env.HOST ?? '127.0.0.1';
server.listen(port, host, () => {
  console.log('대학별 학생총회 현황 http://' + host + ':' + server.address().port);
  void runRefresh();
  schedule();
});
