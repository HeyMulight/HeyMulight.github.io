// Auto-synced with GitHub repositories by .github/workflows/sync-repos.yml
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
    "updated": "2026-12",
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
    "demoUrl": "https://heymulight.com/ai-puppet-studio/"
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
    "stars": 4,
    "forks": 0,
    "lang": "Three.js",
    "updated": "2026-12",
    "accent": "#10b981",
    "freq": 659.25,
    "kind": {
      "zh": "3D 城市沙盘",
      "en": "City builder"
    },
    "desc": {
      "zh": "React + Three.js 未来城市数字孪生设计台：模块化 3D 建筑搭建、实时数据看板与 5 种动态天气系统。",
      "en": "Futuristic modular 3D city builder in React + Three.js featuring live telemetry overlays and 5 dynamic weather systems."
    },
    "repoUrl": "https://github.com/HeyMulight/city-forge-studio",
    "demoUrl": "https://heymulight.com/city-forge-studio/"
  },
  {
    "id": "mulight-sfx",
    "code": "ML-04",
    "name": "mulight-sfx",
    "title": {
      "zh": "沐光音效库 · 600 条 WAV",
      "en": "MuLight SFX · 600 WAVs"
    },
    "category": "visual",
    "featured": true,
    "stars": 0,
    "forks": 1,
    "lang": "Web Audio",
    "updated": "2026-12",
    "accent": "#D7FC45",
    "freq": 698.46,
    "kind": {
      "zh": "声音工坊磁带",
      "en": "AUDIO TAPE"
    },
    "desc": {
      "zh": "600 条免费 WAV 音效，按 22 个剪辑场景分类。支持波形试听、定位卡点、单条和整包下载，另附 50 组提示词。",
      "en": "600 free WAV effects in 22 scene categories. Preview waveforms, find sync points, download single files or the whole library, and explore 50 prompts."
    },
    "repoUrl": "https://github.com/HeyMulight/mulight-sfx",
    "demoUrl": "https://heymulight.com/sfx/"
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
    "demoUrl": "https://heymulight.com/liujing-360/"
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
    "updated": "2026-12",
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
    "demoUrl": "https://heymulight.com/hades-roguelike-release/"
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
    "updated": "2026-12",
    "accent": "#eab308",
    "freq": 493.88,
    "kind": {
      "zh": "钱包会话",
      "en": "Wallet profiles"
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
    "updated": "2026-12",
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
    "demoUrl": "https://heymulight.com/04-cartridge.html#blender-kitchen"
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
    "updated": "2026-12",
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
    "updated": "2026-12",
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
    "demoUrl": "https://heymulight.com/cyber-pulse-apex-titan/"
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
    "updated": "2026-12",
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
    "demoUrl": "https://mulpx.com/"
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
    "updated": "2026-12",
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
    "demoUrl": "https://heymulight.com/clip-workbench/"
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
    "updated": "2026-12",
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
      "zh": "创作者风格手册",
      "en": "Creator Style Brain"
    },
    "category": "ai",
    "featured": false,
    "stars": 1,
    "forks": 0,
    "lang": "Python",
    "updated": "2026-12",
    "accent": "#ec4899",
    "freq": 587.33,
    "kind": {
      "zh": "写作分析",
      "en": "Style analysis"
    },
    "desc": {
      "zh": "用自己的文章提取句长、开头和段落习惯，再拿一篇新稿做对照。",
      "en": "Analyze your own posts, turn patterns into a style guide and compare a draft."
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
    "updated": "2026-12",
    "accent": "#14b8a6",
    "freq": 659.25,
    "kind": {
      "zh": "链上追踪器",
      "en": "CHAIN TRACKER"
    },
    "desc": {
      "zh": "币安 Agent ID 活动线索与 Mint 条件核对工具。对照公开来源检查报名、资格和截止时间，附只读 Python 脚本。",
      "en": "Check campaign eligibility and separate verified requirements from open questions."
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
    "updated": "2026-12",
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
    "updated": "2026-12",
    "accent": "#94a3b8",
    "freq": 783.99,
    "kind": {
      "zh": "金融推演台",
      "en": "RESEARCH DESK"
    },
    "desc": {
      "zh": "用独立模型模拟代币稀释、荷兰拍卖和银行挤兑，比较不同假设下的结果。",
      "en": "Compare hypothetical dilution, auction and bank-run scenarios in independent TypeScript models."
    },
    "repoUrl": "https://github.com/HeyMulight/banker-lab",
    "demoUrl": ""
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
    "updated": "2026-12",
    "accent": "#fb7185",
    "freq": 880,
    "kind": {
      "zh": "风控冷静器",
      "en": "RISK GUARD"
    },
    "desc": {
      "zh": "用模拟行情查看风险评分，逐项核对触发原因和人工确认步骤。",
      "en": "Explore an explainable risk score using example market scenarios."
    },
    "repoUrl": "https://github.com/HeyMulight/fomo-firewall",
    "demoUrl": "https://fomo-firewall-pearl.vercel.app"
  },
  {
    "id": "keel-breakwater",
    "code": "ML-20",
    "name": "keel-breakwater",
    "title": {
      "zh": "Keel · 雨夜机甲",
      "en": "KEEL / BREAKWATER"
    },
    "category": "visual",
    "featured": true,
    "stars": 0,
    "forks": 0,
    "lang": "Blender",
    "updated": "2026-12",
    "accent": "#ff956a",
    "freq": 392,
    "kind": {
      "zh": "镜头手记",
      "en": "Shot study"
    },
    "desc": {
      "zh": "雨夜里的三次切镜。先看脚下的车，再看船头从镜头前掠过。",
      "en": "A three-shot Blender study of scale in a rain-soaked street, with a companion 4K still and a frame-by-frame player."
    },
    "repoUrl": "https://github.com/HeyMulight/keel-breakwater",
    "demoUrl": "https://heymulight.com/04-cartridge.html#keel-breakwater"
  },
  {
    "id": "nightfall-09",
    "code": "ML-21",
    "name": "nightfall-09",
    "title": {
      "zh": "夜航 09",
      "en": "NIGHTFALL 09"
    },
    "category": "visual",
    "featured": true,
    "stars": 0,
    "forks": 0,
    "lang": "Blender",
    "updated": "2026-12",
    "accent": "#7ce1c9",
    "freq": 587.33,
    "kind": {
      "zh": "镜头手记",
      "en": "Shot study"
    },
    "desc": {
      "zh": "夜航 09 正在进港。跟着飞车穿过水母灯雕，降落在九号泊位。",
      "en": "A flying car approaches Bay Nine in a fogbound city. Explore four shots, bilingual captions and stereo sound in a self-contained offline player."
    },
    "repoUrl": "https://github.com/HeyMulight/nightfall-09",
    "demoUrl": "https://heymulight.com/04-cartridge.html#nightfall-09"
  },
  {
    "id": "mulight-motion-lab",
    "code": "ML-22",
    "name": "mulight-motion-lab",
    "title": {
      "zh": "3D 腰髋练习",
      "en": "3D Hip Control"
    },
    "category": "visual",
    "featured": true,
    "stars": 0,
    "forks": 0,
    "lang": "Three.js",
    "updated": "2026-12",
    "accent": "#8ED8FF",
    "freq": 493.88,
    "kind": {
      "zh": "动作对照与跟练",
      "en": "Motion Lab"
    },
    "desc": {
      "zh": "拖动一边的人物，两边一起转。把臀桥停在抬髋那一刻，对照髋部的位置，再看偏差怎么纠正。",
      "en": "Rotate two 3D figures together and pause a glute bridge at the top. Compare hip positions, then watch the correction."
    },
    "repoUrl": "https://github.com/HeyMulight/mulight-motion-lab",
    "demoUrl": "https://heymulight.com/mulight-motion-lab/"
  },
  {
    "id": "mulight-road-lab",
    "code": "ML-24",
    "name": "mulight-road-lab",
    "title": {
      "zh": "生死 27 秒",
      "en": "27 Seconds"
    },
    "category": "visual",
    "featured": true,
    "stars": 0,
    "forks": 0,
    "lang": "Three.js",
    "updated": "2026-12",
    "accent": "#8ED8FF",
    "freq": 440,
    "kind": {
      "zh": "道路视角挑战",
      "en": "Road Lab"
    },
    "desc": {
      "zh": "白车停在斑马线前，你会直接走吗？坐进旁边那辆车的驾驶席，看看前方的盲区。六个路口，六次选择。",
      "en": "A car stops at a crosswalk. Would you cross? Switch to the next driver's seat to see the blind spot, then try all six scenes."
    },
    "repoUrl": "https://github.com/HeyMulight/mulight-road-lab",
    "demoUrl": "https://heymulight.com/mulight-road-lab/"
  },
  {
    "id": "mulight-editor",
    "code": "ML-23",
    "name": "mulight-editor",
    "title": {
      "zh": "沐光剪辑台",
      "en": "Mulight Editor"
    },
    "category": "ai",
    "featured": true,
    "stars": 4,
    "forks": 1,
    "lang": "Python",
    "updated": "2026-12",
    "accent": "#FF955C",
    "freq": 659.25,
    "kind": {
      "zh": "Codex 剪辑 · 剪映精剪",
      "en": "Codex to Jianying"
    },
    "desc": {
      "zh": "告诉 Codex 想怎么剪，在时间线上看它改了哪一段。可以自己挪切点、调字幕，再把画面和声音分轨送到剪映精剪。",
      "en": "Arrange video, voice, music and effects on a timeline with Codex. Refine a clip in Chinese, preview the cut and hand off editable tracks to Jianying Pro on Windows."
    },
    "repoUrl": "https://github.com/HeyMulight/mulight-editor",
    "demoUrl": "https://heymulight.com/mulight-editor/"
  },
  {
    "id": "night-guy",
    "code": "ML-25",
    "name": "night-guy",
    "title": {
      "zh": "夜凯 · 最后一击",
      "en": "Night Guy · The Final Strike"
    },
    "category": "visual",
    "featured": true,
    "stars": 0,
    "forks": 0,
    "lang": "1080p",
    "updated": "2026-12",
    "accent": "#ff737d",
    "freq": 783.99,
    "kind": {
      "zh": "同人短片 · 无声中字",
      "en": "FAN FILM · SILENT"
    },
    "desc": {
      "zh": "《火影忍者》同人重制。赤龙在迈特凯身后成形，冲刺的最后一刻，可以停下来逐帧看。全片 2 分 11 秒，无声，内嵌中文字幕。",
      "en": "An unofficial Naruto fan remake. See the red dragon form behind Might Guy, then step through the final dash. Silent, with Chinese subtitles. 2:11."
    },
    "repoUrl": "https://github.com/HeyMulight/night-guy",
    "demoUrl": "https://heymulight.com/night-guy/"
  },
  {
    "id": "mulight-cinema-skills",
    "code": "ML-26",
    "name": "mulight-cinema-skills",
    "title": {
      "zh": "Mulight Cinema Skills",
      "en": "Mulight Cinema Skills"
    },
    "category": "visual",
    "featured": false,
    "stars": 0,
    "forks": 0,
    "lang": "Python",
    "updated": "2027-01",
    "accent": "#2dd4bf",
    "freq": 523.25,
    "kind": {
      "zh": "互动视听作品",
      "en": "INTERACTIVE"
    },
    "desc": {
      "zh": "沐光影像 · 影片剪辑与 Blender 三维两套独立 Codex 技能的安装导航，保留旧版合辑和下载链接。",
      "en": "沐光影像 · 影片剪辑与 Blender 三维两套独立 Codex 技能的安装导航，保留旧版合辑和下载链接。"
    },
    "repoUrl": "https://github.com/HeyMulight/mulight-cinema-skills",
    "demoUrl": ""
  },
  {
    "id": "mulight-blender",
    "code": "ML-27",
    "name": "mulight-blender",
    "title": {
      "zh": "Mulight Blender",
      "en": "Mulight Blender"
    },
    "category": "visual",
    "featured": false,
    "stars": 0,
    "forks": 0,
    "lang": "HTML",
    "updated": "2027-01",
    "accent": "#60a5fa",
    "freq": 587.33,
    "kind": {
      "zh": "互动视听作品",
      "en": "INTERACTIVE"
    },
    "desc": {
      "zh": "沐光影像 · Blender 三维 Codex Skill。建模、运镜、灯光、材质、动画与渲染，附 3 部作品拆解、10 张截图和棚拍练习。",
      "en": "沐光影像 · Blender 三维 Codex Skill。建模、运镜、灯光、材质、动画与渲染，附 3 部作品拆解、10 张截图和棚拍练习。"
    },
    "repoUrl": "https://github.com/HeyMulight/mulight-blender",
    "demoUrl": ""
  },
  {
    "id": "mulight-film-edit",
    "code": "ML-28",
    "name": "mulight-film-edit",
    "title": {
      "zh": "Mulight Film Edit",
      "en": "Mulight Film Edit"
    },
    "category": "visual",
    "featured": false,
    "stars": 0,
    "forks": 0,
    "lang": "HTML",
    "updated": "2027-01",
    "accent": "#84cc16",
    "freq": 659.25,
    "kind": {
      "zh": "互动视听作品",
      "en": "INTERACTIVE"
    },
    "desc": {
      "zh": "沐光影像 · 影片剪辑 Codex Skill。素材筛选、节奏、声音、字幕与审片，附 3 部作品拆解、9 张截图和 2 个剪辑工具。",
      "en": "沐光影像 · 影片剪辑 Codex Skill。素材筛选、节奏、声音、字幕与审片，附 3 部作品拆解、9 张截图和 2 个剪辑工具。"
    },
    "repoUrl": "https://github.com/HeyMulight/mulight-film-edit",
    "demoUrl": ""
  },
  {
    "id": "mulight-voice-library",
    "code": "ML-29",
    "name": "mulight-voice-library",
    "title": {
      "zh": "Mulight Voice Library",
      "en": "Mulight Voice Library"
    },
    "category": "visual",
    "featured": false,
    "stars": 0,
    "forks": 0,
    "lang": "JavaScript",
    "updated": "2027-01",
    "accent": "#a78bfa",
    "freq": 698.46,
    "kind": {
      "zh": "互动视听作品",
      "en": "INTERACTIVE"
    },
    "desc": {
      "zh": "沐光配音库 · 18 种语言和方言的 AI 配音试听台，独立 Codex Skill，支持沐光剪辑台 A1 旁白工程 | Multilingual voice previews and voiceover tools",
      "en": "沐光配音库 · 18 种语言和方言的 AI 配音试听台，独立 Codex Skill，支持沐光剪辑台 A1 旁白工程 | Multilingual voice previews and voiceover tools"
    },
    "repoUrl": "https://github.com/HeyMulight/mulight-voice-library",
    "demoUrl": "https://heymulight.com/mulight-voice-library/"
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
