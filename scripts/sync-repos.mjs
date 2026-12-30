import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const curatedPath = path.join(rootDir, 'data', 'curated.json');
const outputPath = path.join(rootDir, 'data', 'projects.js');

const USERNAME = 'HeyMulight';
const TOKEN = process.env.GITHUB_TOKEN || '';

const PALETTE = [
  '#38bdf8', '#f59e0b', '#10b981', '#fb923c', '#e879f9',
  '#f43f5e', '#2dd4bf', '#60a5fa', '#84cc16', '#a78bfa'
];
const SCALE = [440.0, 493.88, 523.25, 587.33, 659.25, 698.46, 783.99, 880.0];

function detectCategory(repo) {
  const hay = `${repo.name} ${repo.description || ''} ${(repo.topics || []).join(' ')}`.toLowerCase();
  if (/(game|roguelike|rpg|arcade|pixel|titan|grove|unity|godot|canvas-game)/.test(hay)) return 'game';
  if (/(webgl|three|3d|blender|sfx|audio|video|clip|360|film|shader|puppet|avatar|render|visual)/.test(hay)) return 'visual';
  if (/(web3|crypto|bsc|solana|eth|wallet|mint|defi|chain|erc|radar|token|reserve|fomo|onchain)/.test(hay)) return 'web3';
  return 'ai';
}

function defaultKind(cat) {
  if (cat === 'visual') return { zh: '互动视听作品', en: 'INTERACTIVE' };
  if (cat === 'game') return { zh: '独立网页游戏', en: 'WEB GAME' };
  if (cat === 'web3') return { zh: '链上工具雷达', en: 'WEB3 TOOL' };
  return { zh: 'AI 工具与技能', en: 'AI PROJECT' };
}

function titleCase(slug) {
  return slug
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, ch => ch.toUpperCase());
}

// Partial overrides (for instance, an accent alone) must work in every mode.
function localized(value, fallback) {
  const text = v => typeof v === 'string' ? v.trim() : '';
  const common = text(value) || text(value?.zh) || text(value?.en);
  return { zh: text(value?.zh) || common || fallback.zh, en: text(value?.en) || common || fallback.en };
}

async function fetchAllRepos() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'heymulight-auto-sync'
  };
  if (TOKEN) headers.Authorization = `Bearer ${TOKEN}`;

  const repos = [];
  for (let page = 1; page <= 5; page++) {
    const res = await fetch(
      `https://api.github.com/users/${USERNAME}/repos?per_page=100&type=owner&sort=pushed&page=${page}`,
      { headers }
    );
    if (!res.ok) {
      throw new Error(`GitHub API failed with HTTP ${res.status}: ${await res.text()}`);
    }
    const batch = await res.json();
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return repos;
}

export function buildProjects(curated, repos) {
  const excludeSet = new Set((curated.exclude || []).map(s => s.toLowerCase()));
  const overrides = curated.overrides || {};
  const minYear = Number(curated.minYear || 2026);

  const projects = [];
  const usedNames = new Set();

  // First pass: preserve curated order for known overrides that still exist
  const byLower = new Map(repos.map(r => [r.name.toLowerCase(), r]));
  let nextNum = 1;
  // Reserve explicit serials first, even when the entry comes later in the file.
  const reserved = new Set(Object.values(overrides).map(o => o?.code).filter(Boolean));
  const usedCodes = new Set();
  let serial = 1;
  function allocateCode(requested) {
    let code = requested;
    if (!code || usedCodes.has(code)) {
      do { code = 'ML-' + String(serial++).padStart(2, '0'); }
      while (reserved.has(code) || usedCodes.has(code));
    }
    usedCodes.add(code);
    return code;
  }

  for (const [key, override] of Object.entries(overrides)) {
    const ov = override || {};
    const repo = byLower.get(key.toLowerCase());
    if (!repo || repo.private || usedNames.has(key.toLowerCase())) continue;
    const topics = (repo.topics || []).map(t => t.toLowerCase());
    if (topics.includes('hide') || topics.includes('hidden')) continue;

    usedNames.add(repo.name.toLowerCase());
    const featured = topics.includes('unfeatured')
      ? false
      : (topics.includes('featured') || topics.includes('showcase') || Boolean(ov.featured));

    const category = ['visual','game','web3','ai'].includes(ov.category) ? ov.category : detectCategory(repo);
    const name = titleCase(repo.name) || repo.name;
    const description = (repo.description || '').trim();
    projects.push({
      id: repo.name.toLowerCase(),
      code: allocateCode(ov.code),
      name: repo.name,
      title: localized(ov.title, { zh: name, en: name }),
      category,
      featured,
      stars: repo.stargazers_count || 0,
      forks: repo.forks_count || 0,
      lang: ov.lang || repo.language || 'Project',
      updated: (repo.pushed_at || '').slice(0, 7) || '2026-01',
      accent: ov.accent || PALETTE[nextNum % PALETTE.length],
      freq: ov.freq || SCALE[nextNum % SCALE.length],
      kind: localized(ov.kind, defaultKind(category)),
      desc: localized(ov.desc, { zh: description || '打开 GitHub 查看项目说明。', en: description || 'View the project on GitHub.' }),
      repoUrl: repo.html_url,
      demoUrl: (ov.demoUrl || repo.homepage || '').trim()
    });
    nextNum++;
  }

  // Second pass: automatically discover brand-new public repos (>= minYear, non-fork, non-excluded)
  const newRepos = repos.filter(repo => {
    const lower = repo.name.toLowerCase();
    if (usedNames.has(lower) || excludeSet.has(lower)) return false;
    if (repo.private || repo.fork || repo.archived) return false;
    const topics = (repo.topics || []).map(t => t.toLowerCase());
    if (topics.includes('hide') || topics.includes('hidden') || topics.includes('archive')) return false;

    const pushedYear = Number((repo.pushed_at || '0000').slice(0, 4));
    const explicitlyShown = topics.includes('featured') || topics.includes('showcase');
    if (!explicitlyShown && pushedYear < minYear) return false;

    // Require at least a description, homepage, or showcase topic so empty scratch repos don't clutter the site
    const hasSignal = Boolean((repo.description || '').trim() || (repo.homepage || '').trim() || explicitlyShown || repo.stargazers_count > 0);
    return hasSignal;
  });

  // Sort newly discovered repos newest first, and insert them right after featured items (or at top if featured)
  newRepos.sort((a, b) => (b.pushed_at || '').localeCompare(a.pushed_at || ''));

  const autoFeatured = [];
  const autoRegular = [];

  for (const repo of newRepos) {
    const topics = (repo.topics || []).map(t => t.toLowerCase());
    const cat = detectCategory(repo);
    const featured = topics.includes('featured') || topics.includes('showcase');
    const cleanDesc = (repo.description || '').trim() || `Open-source project by ${USERNAME}.`;
    const item = {
      id: repo.name.toLowerCase(),
      code: allocateCode(),
      name: repo.name,
      title: { zh: titleCase(repo.name), en: titleCase(repo.name) },
      category: cat,
      featured,
      stars: repo.stargazers_count || 0,
      forks: repo.forks_count || 0,
      lang: repo.language || 'Project',
      updated: (repo.pushed_at || '').slice(0, 7) || '2026-01',
      accent: PALETTE[nextNum % PALETTE.length],
      freq: SCALE[nextNum % SCALE.length],
      kind: defaultKind(cat),
      desc: { zh: cleanDesc, en: cleanDesc },
      repoUrl: repo.html_url,
      demoUrl: (repo.homepage || '').trim()
    };
    nextNum++;
    if (featured) autoFeatured.push(item);
    else autoRegular.push(item);
  }

  const finalProjects = [...autoFeatured, ...projects, ...autoRegular];
  if (!finalProjects.some(p => p.featured) || finalProjects.some(p =>
      !p.title.zh || !p.title.en || !p.desc.zh || !p.desc.en || !p.kind.zh || !p.kind.en ||
      !Number.isFinite(p.freq) || p.freq <= 0 || !/^#[a-f0-9]{6}$/i.test(p.accent))) {
    throw new Error('Invalid or missing project data. Keeping the previous catalogue.');
  }
  return finalProjects;
}

async function main() {
  const curated = JSON.parse(fs.readFileSync(curatedPath, 'utf8'));
  const finalProjects = buildProjects(curated, await fetchAllRepos());

  const fileContent = `// Auto-synced with GitHub repositories by .github/workflows/sync-repos.yml
// Curated overrides live in data/curated.json

export const PROFILE = {
  login: 'HeyMulight',
  name: 'Mulight',
  zhName: '沐光',
  avatar: 'https://avatars.githubusercontent.com/u/129591052?v=4',
  githubUrl: 'https://github.com/HeyMulight',
  xHandle: '@Mulight',
  xUrl: 'https://x.com/Mulight',
  siteUrl: 'https://heymulight.com/',
  tagline: {
    zh: 'AI 创意工程师 · 把 3D 空间、游戏机制、音效工具与 Agent 技能做成可玩的作品',
    en: 'Creative Technologist · Building interactive 3D worlds, browser games, sound tools & AI agent skills'
  },
  shortRole: {
    zh: '互动视觉 · 网页游戏 · AI Skills · 链上雷达',
    en: 'WebGL & 3D · Games · AI Skills · On-chain Radars'
  }
};

export const CATEGORIES = [
  { id: 'all', zh: '全部精选', en: 'All Works' },
  { id: 'visual', zh: '3D / 互动视听', en: '3D & Audio-Visual' },
  { id: 'game', zh: '独立游戏', en: 'Web Games' },
  { id: 'ai', zh: 'AI Skills / 创作', en: 'AI & Creator' },
  { id: 'web3', zh: 'Web3 雷达', en: 'Web3 & Tools' }
];

export const PROJECTS = ${JSON.stringify(finalProjects, null, 2)};

export function getLang() {
  const saved = localStorage.getItem('mulight_lang');
  return saved === 'en' ? 'en' : 'zh';
}

export function setLang(lang) {
  localStorage.setItem('mulight_lang', lang);
  window.dispatchEvent(new CustomEvent('mulight:langchange', { detail: lang }));
}

export function getTotals(list = PROJECTS) {
  const stars = list.reduce((sum, p) => sum + (p.stars || 0), 0);
  const demos = list.filter(p => Boolean(p.demoUrl)).length;
  return { count: list.length, stars, demos };
}

export async function syncLiveStars(onUpdate) {
  try {
    const res = await fetch('https://api.github.com/users/HeyMulight/repos?per_page=100&sort=pushed', {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!res.ok) return;
    const repos = await res.json();
    if (!Array.isArray(repos)) return;
    const byName = new Map(repos.map(r => [r.name.toLowerCase(), r]));
    let changed = false;
    for (const p of PROJECTS) {
      const live = byName.get(p.name.toLowerCase());
      if (live && typeof live.stargazers_count === 'number' && live.stargazers_count !== p.stars) {
        p.stars = live.stargazers_count;
        p.forks = live.forks_count ?? p.forks;
        changed = true;
      }
    }
    if (changed && typeof onUpdate === 'function') onUpdate(PROJECTS);
  } catch (_) {}
}
`;

  fs.writeFileSync(outputPath, fileContent, 'utf8');
  console.log(`Synced ${finalProjects.length} projects.`);
}

if (path.resolve(process.argv[1] || '') === fileURLToPath(import.meta.url)) main().catch(err => {
  console.error(err);
  process.exit(1);
});
