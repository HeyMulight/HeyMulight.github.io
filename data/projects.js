// Auto-synced with GitHub repositories by .github/workflows/sync-repos.yml
// Curated overrides live in data/curated.json

export const PROFILE = {
  login: 'HeyMulight',
  name: 'Mulight',
  zhName: '沐光',
  avatar: 'https://avatars.githubusercontent.com/u/129591052?v=4',
  githubUrl: 'https://github.com/HeyMulight',
  xHandle: '@Mulgiht',
  xUrl: 'https://x.com/Mulgiht',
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

export const PROJECTS = [
  {
    "id": "human-social-copy",
    "code": "ML-01",
    "name": "human-social-copy",
    "title": {
      "zh": "Human Social Copy",
      "en": "Human Social Copy"
    },
    "category": "ai",
    "featured": true,
    "stars": 37,
    "forks": 3,
    "lang": "Skill / MD",
    "updated": "2026-08",
    "accent": "#f59e0b",
    "freq": 523.25,
    "kind": {
      "zh": "AI 写作模块",
      "en": "AI SKILL"
    },
    "desc": {
      "zh": "把 AI / 工具 / Crypto 内容写成真人风格的中文社媒写作技能，适配 Claude Code 与 Hermes Agent。",
      "en": "Agent skill that turns AI, tooling, and crypto notes into natural, human-toned Chinese social posts."
    },
    "repoUrl": "https://github.com/HeyMulight/human-social-copy",
    "demoUrl": ""
  },
  {
    "id": "ai-puppet-studio",
    "code": "ML-02",
    "name": "ai-puppet-studio",
    "title": {
      "zh": "AI Puppet Studio",
      "en": "AI Puppet Studio"
    },
    "category": "visual",
    "featured": true,
    "stars": 1,
    "forks": 0,
    "lang": "TypeScript",
    "updated": "2026-12",
    "accent": "#38bdf8",
    "freq": 587.33,
    "kind": {
      "zh": "WEBGL2 引擎",
      "en": "WEBGL2 RIG"
    },
    "desc": {
      "zh": "开源 AI 2D 骨骼人偶工坊（类 Live2D）：单图变 WebGL2 互动角色，支持 Verlet 物理、麦克风口型同步、6 套 3D 场景与 60FPS MP4 录屏。",
      "en": "Open-source Live2D-style WebGL2 avatar studio: turn 1 image into a rigged puppet with Verlet physics, mic lip-sync, 6 3D scenes & 60FPS MP4 export."
    },
    "repoUrl": "https://github.com/HeyMulight/ai-puppet-studio",
    "demoUrl": "https://0xmulight.github.io/ai-puppet-studio/"
  },
  {
    "id": "city-forge-studio",
    "code": "ML-03",
    "name": "city-forge-studio",
    "title": {
      "zh": "City Forge 未来城市",
      "en": "City Forge Studio"
    },
    "category": "visual",
    "featured": true,
    "stars": 3,
    "forks": 0,
    "lang": "Three.js",
    "updated": "2026-05",
    "accent": "#10b981",
    "freq": 659.25,
    "kind": {
      "zh": "3D 数字孪生",
      "en": "3D CITY TWIN"
    },
    "desc": {
      "zh": "React + Three.js 未来城市数字孪生设计台：模块化 3D 建筑搭建、实时数据看板与 5 种动态天气系统。",
      "en": "Futuristic modular 3D city builder in React + Three.js featuring live telemetry overlays and 5 dynamic weather systems."
    },
    "repoUrl": "https://github.com/HeyMulight/city-forge-studio",
    "demoUrl": "https://0xmulight.github.io/city-forge-studio"
  },
  {
    "id": "50-sfx-studio",
    "code": "ML-04",
    "name": "50-sfx-studio",
    "title": {
      "zh": "50 SFX 免费音效库",
      "en": "50 SFX Studio"
    },
    "category": "visual",
    "featured": true,
    "stars": 0,
    "forks": 0,
    "lang": "Web Audio",
    "updated": "2026-12",
    "accent": "#fb923c",
    "freq": 698.46,
    "kind": {
      "zh": "声音工坊磁带",
      "en": "AUDIO TAPE"
    },
    "desc": {
      "zh": "50 条免费 WAV / MP3 音效、50 组提示词与 36 秒短片的 73 个声音落点，支持在线试听、复制提示词与按分镜建库。",
      "en": "50 free WAV/MP3 sound effects, 50 prompt recipes, and 73 film sound cue points with instant browser auditioning."
    },
    "repoUrl": "https://github.com/HeyMulight/50-sfx-studio",
    "demoUrl": "https://heymulight.github.io/50-sfx-studio/"
  },
  {
    "id": "liujing-360",
    "code": "ML-05",
    "name": "liujing-360",
    "title": {
      "zh": "六境 · 6K 360°",
      "en": "Liujing 6K 360°"
    },
    "category": "visual",
    "featured": true,
    "stars": 0,
    "forks": 0,
    "lang": "Panoramic Web",
    "updated": "2026-12",
    "accent": "#e879f9",
    "freq": 783.99,
    "kind": {
      "zh": "6K 全景胶片",
      "en": "6K FILM REEL"
    },
    "desc": {
      "zh": "《六境》6K 360° 建筑全景短片，在浏览器里直接自由环视与漫游的空间光影作品。",
      "en": "A 6K 360° architectural panoramic short film playable directly inside a browser viewport."
    },
    "repoUrl": "https://github.com/HeyMulight/liujing-360",
    "demoUrl": "https://0xmulight.github.io/liujing-360/"
  },
  {
    "id": "hades-roguelike-release",
    "code": "ML-06",
    "name": "hades-roguelike-release",
    "title": {
      "zh": "冥界无尽录",
      "en": "Endless Underworld"
    },
    "category": "game",
    "featured": true,
    "stars": 3,
    "forks": 0,
    "lang": "TypeScript",
    "updated": "2026-11",
    "accent": "#f43f5e",
    "freq": 880,
    "kind": {
      "zh": "肉鸽游戏卡带",
      "en": "GAME CART"
    },
    "desc": {
      "zh": "《冥界无尽录》电脑版与手机版双端独立源码，专为硬核玩家打造的地狱 3× 难度动作肉鸽。",
      "en": "Dual desktop/mobile indie roguelike action game source built around an intense 3× Hell difficulty mode."
    },
    "repoUrl": "https://github.com/HeyMulight/hades-roguelike-release",
    "demoUrl": ""
  },
  {
    "id": "binance-wallet-multi",
    "code": "ML-07",
    "name": "binance-wallet-multi",
    "title": {
      "zh": "多钱包管理 Skill",
      "en": "Binance Wallet Multi"
    },
    "category": "web3",
    "featured": true,
    "stars": 7,
    "forks": 1,
    "lang": "Python",
    "updated": "2026-11",
    "accent": "#eab308",
    "freq": 493.88,
    "kind": {
      "zh": "安全密钥芯片",
      "en": "WALLET CHIP"
    },
    "desc": {
      "zh": "币安 Agentic Wallet 多钱包管理 Skill：保留现有会话、按编号调用、登录与地址核验，默认只读安全模式。",
      "en": "Multi-wallet management skill for Binance Agentic Wallet with session persistence, indexed calls & read-only safety."
    },
    "repoUrl": "https://github.com/HeyMulight/binance-wallet-multi",
    "demoUrl": ""
  },
  {
    "id": "blender-kitchen",
    "code": "ML-08",
    "name": "blender-kitchen",
    "title": {
      "zh": "Blender 全自动 3D 厨房",
      "en": "Blender Kitchen AI"
    },
    "category": "visual",
    "featured": true,
    "stars": 6,
    "forks": 2,
    "lang": "Blender / Prompt",
    "updated": "2026-11",
    "accent": "#60a5fa",
    "freq": 440,
    "kind": {
      "zh": "3D 建模蓝图",
      "en": "3D BLUEPRINT"
    },
    "desc": {
      "zh": "Antigravity / Claude 联动本地 Blender 全自动生成 3D 厨房场景的完整提示词与流程方案。",
      "en": "End-to-end prompt system driving local Blender to model and light a full 3D kitchen automatically."
    },
    "repoUrl": "https://github.com/HeyMulight/blender-kitchen",
    "demoUrl": ""
  },
  {
    "id": "bsc-mint-preflight",
    "code": "ML-09",
    "name": "bsc-mint-preflight",
    "title": {
      "zh": "BSC Mint 预检雷达",
      "en": "BSC Mint Preflight"
    },
    "category": "web3",
    "featured": false,
    "stars": 5,
    "forks": 1,
    "lang": "Python",
    "updated": "2026-11",
    "accent": "#2dd4bf",
    "freq": 554.37,
    "kind": {
      "zh": "链上预检模块",
      "en": "RPC SCANNER"
    },
    "desc": {
      "zh": "输入 CA 或 Mint 链接，通过经验库与并发 RPC 快速查明合约函数、价格与白名单资格，绝不自动签名。",
      "en": "Read-only BSC mint preflight skill inspecting ABI, pricing & eligibility via experience DB + parallel RPC."
    },
    "repoUrl": "https://github.com/HeyMulight/bsc-mint-preflight",
    "demoUrl": ""
  },
  {
    "id": "cyber-pulse-apex-titan",
    "code": "ML-10",
    "name": "cyber-pulse-apex-titan",
    "title": {
      "zh": "赛博脉冲：终焉泰坦 V5",
      "en": "Cyber Pulse: Apex Titan"
    },
    "category": "game",
    "featured": false,
    "stars": 0,
    "forks": 0,
    "lang": "HTML5 Game",
    "updated": "2026-11",
    "accent": "#22d3ee",
    "freq": 622.25,
    "kind": {
      "zh": "单文件街机",
      "en": "ARCADE ROM"
    },
    "desc": {
      "zh": "单文件赛博朋克网页动作游戏，零构建依赖，双击 HTML 即可在浏览器高速开战。",
      "en": "Single-file cyberpunk action browser game with zero build steps — open and play immediately."
    },
    "repoUrl": "https://github.com/HeyMulight/cyber-pulse-apex-titan",
    "demoUrl": ""
  },
  {
    "id": "squeek-grove",
    "code": "ML-11",
    "name": "squeek-grove",
    "title": {
      "zh": "仓鼠花园 Squeek Grove",
      "en": "Squeek Grove"
    },
    "category": "game",
    "featured": false,
    "stars": 1,
    "forks": 0,
    "lang": "JavaScript",
    "updated": "2026-11",
    "accent": "#84cc16",
    "freq": 739.99,
    "kind": {
      "zh": "治愈经营卡带",
      "en": "COZY GAME"
    },
    "desc": {
      "zh": "受真实仓鼠跑轮活动启发的双语园艺经营游戏：种植、灌溉、收获与交付订单，无需连接钱包。",
      "en": "Bilingual gardening sim inspired by real hamster wheel activity — plant, water, harvest & fulfill orders."
    },
    "repoUrl": "https://github.com/HeyMulight/squeek-grove",
    "demoUrl": ""
  },
  {
    "id": "clip-workbench",
    "code": "ML-12",
    "name": "clip-workbench",
    "title": {
      "zh": "浏览器视频切片台",
      "en": "Clip Workbench"
    },
    "category": "visual",
    "featured": false,
    "stars": 0,
    "forks": 0,
    "lang": "Python / Web",
    "updated": "2026-11",
    "accent": "#a78bfa",
    "freq": 830.61,
    "kind": {
      "zh": "视频切片工具",
      "en": "VIDEO CUTTER"
    },
    "desc": {
      "zh": "在浏览器里按时间戳快速将视频切成短片段，打开即可使用，无需安装繁重剪辑软件。",
      "en": "Timestamp-driven video clip workbench running directly in the browser without desktop software."
    },
    "repoUrl": "https://github.com/HeyMulight/clip-workbench",
    "demoUrl": "https://0xMulight.github.io/clip-workbench/"
  },
  {
    "id": "gpt63-blender-render-rules",
    "code": "ML-13",
    "name": "gpt63-blender-render-rules",
    "title": {
      "zh": "Blender 电影级渲染规则",
      "en": "Cinema Blender Rules v2"
    },
    "category": "visual",
    "featured": false,
    "stars": 0,
    "forks": 0,
    "lang": "Rules / Skill",
    "updated": "2026-12",
    "accent": "#f97316",
    "freq": 466.16,
    "kind": {
      "zh": "渲染规范手册",
      "en": "RENDER SPEC"
    },
    "desc": {
      "zh": "GPT-6.3 + Blender 电影级 3D 渲染硬性提示词规则 v2.0，包含中英文 Prompt、AGENTS.md 与 SKILL.md。",
      "en": "Strict cinematic Blender rendering specification v2.0 packaged with bilingual prompts, AGENTS.md & SKILL.md."
    },
    "repoUrl": "https://github.com/HeyMulight/gpt63-blender-render-rules",
    "demoUrl": ""
  },
  {
    "id": "hot-tools-tweet",
    "code": "ML-14",
    "name": "hot-tools-tweet",
    "title": {
      "zh": "热门工具自动推文机",
      "en": "Hot Tools Tweet"
    },
    "category": "ai",
    "featured": false,
    "stars": 3,
    "forks": 0,
    "lang": "Python",
    "updated": "2026-07",
    "accent": "#ef4444",
    "freq": 523.25,
    "kind": {
      "zh": "自动化流水线",
      "en": "AUTO PIPELINE"
    },
    "desc": {
      "zh": "自动发现全网热门实用开源工具，改写成高可读中文教程推文并定时推送到 Telegram。",
      "en": "Automated pipeline that discovers trending tools, writes Chinese tutorial threads & dispatches to Telegram."
    },
    "repoUrl": "https://github.com/HeyMulight/hot-tools-tweet",
    "demoUrl": ""
  },
  {
    "id": "creator-style-brain",
    "code": "ML-15",
    "name": "creator-style-brain",
    "title": {
      "zh": "Creator OS 五件套",
      "en": "Creator OS Suite (5×)"
    },
    "category": "ai",
    "featured": false,
    "stars": 1,
    "forks": 0,
    "lang": "Python",
    "updated": "2026-11",
    "accent": "#ec4899",
    "freq": 587.33,
    "kind": {
      "zh": "创作者矩阵",
      "en": "CREATOR KIT"
    },
    "desc": {
      "zh": "风格大脑、选题库、脚本教练、视频工坊与增长分析 5 仓联动，组成完整的个人自媒体 AI 生产系统。",
      "en": "Five modular repos (Style Brain, Idea Vault, Script Coach, Video Studio, Growth Analyst) for end-to-end publishing."
    },
    "repoUrl": "https://github.com/HeyMulight/creator-style-brain",
    "demoUrl": ""
  },
  {
    "id": "agent-id-hunter",
    "code": "ML-16",
    "name": "agent-id-hunter",
    "title": {
      "zh": "Agent ID 链上猎手",
      "en": "Agent ID Hunter"
    },
    "category": "web3",
    "featured": false,
    "stars": 3,
    "forks": 0,
    "lang": "Python",
    "updated": "2026-11",
    "accent": "#14b8a6",
    "freq": 659.25,
    "kind": {
      "zh": "链上追踪器",
      "en": "CHAIN TRACKER"
    },
    "desc": {
      "zh": "专注 Agent ID 赛道的链上监控与筛选脚本，快速捕获早期发射标的与活跃信号。",
      "en": "Focused on-chain tracker for Agent ID launches, surfacing early signals and contract activity."
    },
    "repoUrl": "https://github.com/HeyMulight/agent-id-hunter",
    "demoUrl": ""
  },
  {
    "id": "elysium-radar",
    "code": "ML-17",
    "name": "elysium-radar",
    "title": {
      "zh": "Elysium 99901 雷达",
      "en": "Elysium Radar"
    },
    "category": "web3",
    "featured": false,
    "stars": 2,
    "forks": 0,
    "lang": "Python",
    "updated": "2026-11",
    "accent": "#6366f1",
    "freq": 698.46,
    "kind": {
      "zh": "ERC-404 雷达",
      "en": "404 RADAR"
    },
    "desc": {
      "zh": "只读 Kinetiq Elysium (99901) 新币发射与 ERC-404 Machines 链上实时监控雷达。",
      "en": "Read-only Kinetiq Elysium (99901) monitor tracking new token deployments and ERC-404 Machines."
    },
    "repoUrl": "https://github.com/HeyMulight/elysium-radar",
    "demoUrl": ""
  },
  {
    "id": "banker-lab",
    "code": "ML-18",
    "name": "banker-lab",
    "title": {
      "zh": "Standard Reserve 研究台",
      "en": "Banker Lab"
    },
    "category": "web3",
    "featured": false,
    "stars": 1,
    "forks": 0,
    "lang": "TypeScript",
    "updated": "2026-09",
    "accent": "#94a3b8",
    "freq": 783.99,
    "kind": {
      "zh": "金融推演台",
      "en": "RESEARCH DESK"
    },
    "desc": {
      "zh": "非官方独立 Standard Reserve 研究台：可视化推演代币稀释、荷兰拍与反向挤兑博弈模型。",
      "en": "Independent interactive research desk modeling dilution curves, Dutch auctions & inverted bank runs."
    },
    "repoUrl": "https://github.com/HeyMulight/banker-lab",
    "demoUrl": "https://www.standardreserve.xyz/"
  },
  {
    "id": "fomo-firewall",
    "code": "ML-19",
    "name": "fomo-firewall",
    "title": {
      "zh": "FOMO 情绪防火墙",
      "en": "FOMO Firewall"
    },
    "category": "web3",
    "featured": false,
    "stars": 1,
    "forks": 0,
    "lang": "TypeScript",
    "updated": "2026-09",
    "accent": "#fb7185",
    "freq": 880,
    "kind": {
      "zh": "风控冷静器",
      "en": "RISK GUARD"
    },
    "desc": {
      "zh": "写给高频交易者的冲动拦截网页工具，在 FOMO 下单前强制完成冷静清单核验。",
      "en": "Web utility built to intercept impulsive FOMO trades with a structured pre-execution cooldown check."
    },
    "repoUrl": "https://github.com/HeyMulight/fomo-firewall",
    "demoUrl": "https://fomo-firewall-pearl.vercel.app"
  }
];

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
