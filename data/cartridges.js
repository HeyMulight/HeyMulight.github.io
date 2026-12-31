// Order here controls the shelf. GitHub sync keeps the shared catalogue up to date.
export const CARTRIDGES = {
  "night-guy": {
    "keys": "火影 火影忍者 夜凯 迈特凯 迈特·凯 八门遁甲 宇智波斑 赤龙 最后一击 同人 重制 动画 动漫 复刻 短片 可灵 naruto night guy might gai madara fan remake",
    "how": {
      "zh": "点「播放短片」直接看，或打开分章播放页，跳到 00:31 看赤龙现形。暂停后可按帧查看。",
      "en": "Play here, or open the chapter player and jump to 00:31 for the dragon. Pause to step through the frames."
    },
    "topics": [
      "naruto",
      "night-guy",
      "anime",
      "fan-film",
      "ai-animation",
      "frame-by-frame"
    ],
    "label": {
      "zh": "分章播放",
      "en": "Chapter player"
    },
    "poster": "./cartridges/night-guy.jpg",
    "movie": "https://heymulight.com/night-guy/media/night-guy.mp4",
    "duration": "2:11"
  },
  "mulight-road-lab": {
    "keys": "沐光实验室 生死27秒 交通安全 道路安全 斑马线 盲区 司机 视角 挑战 3D road safety blind spot",
    "how": {
      "zh": "在斑马线前做一次选择，暂停画面，切换到司机视角。拖动时间轴，找出行人第一次出现在视野里的瞬间。",
      "en": "Make a choice at the crossing. Pause, switch to the driver's view and scrub until the pedestrian is visible."
    },
    "topics": ["road-safety", "threejs", "webgl2", "simulation"],
    "label": {"zh":"开始挑战","en":"Start challenge"},
    "poster": "./cartridges/mulight-road-lab.jpg"
  },
  "keel-breakwater": {
    "keys": "机甲 巨兽 雨夜 科幻 4k 镜头 分镜 渲染 短片 电影 逐帧 breakwater mecha",
    "how": {
      "zh": "点播放，留意第二镜落脚时溅起的水雾。想逐帧看，可以下载离线版，解压后打开 index.html，选「落脚与水雾」。",
      "en": "Watch the spray as the foot lands in shot 02. For frame stepping, extract the offline ZIP and open index.html."
    },
    "topics": [
      "blender",
      "3d-art",
      "cinematic",
      "lighting",
      "cinematography",
      "mech",
      "vfx",
      "video-player",
      "frame-by-frame",
      "javascript"
    ],
    "label": {
      "zh": "下载离线版",
      "en": "Get offline ZIP"
    },
    "poster": "./cartridges/keel-breakwater.webp",
    "movie": "./cartridges/keel-breakwater.mp4",
    "duration": "0:06",
    "link": "https://github.com/HeyMulight/keel-breakwater/archive/refs/heads/main.zip"
  },
  "nightfall-09": {
    "keys": "短片 渲染 飞车 水母 科幻 夜航 逐帧 剪辑 分镜 镜头 电影 slow motion",
    "how": {
      "zh": "播放到第二镜，留意飞车掠过灯雕时车身上的光。在线版带中英字幕，离线版可循环单个镜头。",
      "en": "In shot 02, watch the reflection pass over the car. The web player includes bilingual captions. Loop individual shots in the offline version."
    },
    "topics": [
      "blender",
      "cinematography",
      "sci-fi",
      "cinematic",
      "animation",
      "3d-rendering",
      "sound-design",
      "subtitles",
      "video-player",
      "javascript"
    ],
    "label": {
      "zh": "下载离线版",
      "en": "Get offline ZIP"
    },
    "poster": "./cartridges/nightfall-09.webp",
    "movie": "./cartridges/nightfall-09.mp4",
    "duration": "0:36",
    "link": "https://github.com/HeyMulight/nightfall-09/archive/refs/heads/main.zip",
    "subtitles": "./cartridges/nightfall-09.vtt"
  },
  "mulight-motion-lab": {
    "keys": "沐光实验室 3D腰髋控制 骨盆 运动 锻炼 动作正误 动作纠正 居家健身 靠墙半蹲 半跪拉伸 臀桥 仰卧抬腿 单人练习 解剖透视 AI对照 关节点 姿态识别 跟练 glute bridge hip flexor wall squat pose tracking motion lab",
    "how": {
      "zh": "选「臀桥」，点「抬髋」和「看局部」。拖动人物换角度，再点「看怎么改」，观察橙红色一侧的变化。想跟做时可切到「单人练习」。",
      "en": "Choose 臀桥 (bridge), then 抬髋 (lift) and 看局部 (detail). Drag to rotate. Select 看怎么改 to watch the orange figure adjust. Use 单人练习 to follow along."
    },
    "topics": [
      "threejs",
      "mediapipe",
      "pose-estimation",
      "anatomy",
      "webgl2",
      "pose-landmarks",
      "3d-animation",
      "motion-analysis",
      "exercise",
      "fitness",
      "javascript"
    ],
    "label": {
      "zh": "打开练习",
      "en": "Start practice"
    },
    "poster": "./cartridges/mulight-motion-lab.jpg"
  },
  "mulight-editor": {
    "keys": "沐光剪辑台 剪映专业版 视频剪辑 视频编辑 剪辑工具 自动剪辑 多轨时间线 草稿 分轨 视频配乐 音效 配音 拟音 中文指令 监看 音频剪辑 剪辑台 Codex技能 muguang-sound sound effects multitrack timeline audio mixing",
    "how": {
      "zh": "点「直接打开网页版」试剪。想让 Codex 帮忙，就复制安装指令发给它。剪好后在沐光对照改动，导入剪映继续精剪。",
      "en": "Try the web editor or copy the install prompt into Codex. Review changes in Mulight and send the separate tracks to Jianying."
    },
    "topics": [
      "codex-skill",
      "video-editing",
      "jianying",
      "ffmpeg",
      "openai-codex",
      "agent-skills",
      "video-editor",
      "audio-editing",
      "multitrack",
      "sound-design",
      "sound-effects",
      "jianying-draft",
      "python",
      "windows"
    ],
    "poster": "./cartridges/mulight-editor.png",
    "guideUrl": "https://heymulight.com/mulight-editor/#codex",
    "downloadUrl": "https://github.com/HeyMulight/mulight-editor/archive/refs/heads/main.zip"
  },
  "hades-roguelike-release": {
    "keys": "地牢 闯关 战斗 肉鸽 像素 振刀 动作 手机游戏 roguelike roguelite dungeon phaser",
    "how": {
      "zh": "先选武器。电脑用 WASD 移动、按住左键连击、空格冲刺，冲刺接右键放绝技。手机用摇杆走位，点「冲刺」接「特技」。",
      "en": "Choose a weapon. Move with WASD, hold left click to attack and press Space then right-click for a dash special. On touch, use the stick and tap Dash then Special."
    },
    "topics": [
      "roguelike",
      "roguelite",
      "action-rpg",
      "phaser",
      "phaser3",
      "browser-game",
      "web-game",
      "dungeon-crawler",
      "pixel-art",
      "typescript",
      "mobile-game"
    ],
    "label": {
      "zh": "立即开玩",
      "en": "Play now"
    },
    "mobile": "https://heymulight.com/hades-roguelike-release/mobile/",
    "poster": "./cartridges/hades-roguelike-release.webp"
  },
  "ai-puppet-studio": {
    "keys": "数字人 虚拟主播 骨骼 立绘 直播 口型 图钉 动画 vtuber puppet live2d",
    "how": {
      "zh": "选一个背景，在示例角色的头发上按下左键并拖动，松手观察回弹。右键可以移除图钉。",
      "en": "Pick a scene, pin a strand of hair and drag it. Release to see the spring motion, then right-click to remove the pin."
    },
    "topics": [
      "2d-rigging",
      "ai-avatar",
      "obs-browser-source",
      "react",
      "typescript",
      "verlet-physics",
      "vtuber",
      "webgl2",
      "puppet-animation",
      "avatar",
      "animation",
      "live2d-style",
      "motion-design"
    ],
    "label": {
      "zh": "打开体验",
      "en": "Open live"
    },
    "poster": "./cartridges/ai-puppet-studio.webp"
  },
  "squeek-grove": {
    "keys": "种田 农场 经营 种菜 仓鼠 放松 治愈 休闲 花园 farming cozy garden hamster",
    "how": {
      "zh": "在第三块地补种胡萝卜，接「树下的野餐篮」。用露水加速，收齐两根胡萝卜和一朵雏菊，留在仓库交单。",
      "en": "Plant a carrot in the third plot and accept the picnic order. Water with dew, then keep two carrots and a daisy in storage for delivery."
    },
    "topics": [
      "farming-game",
      "gardening-game",
      "cozy-game",
      "browser-game",
      "web-game",
      "javascript",
      "simulation-game",
      "casual-game",
      "hamster"
    ],
    "label": {
      "zh": "立即开玩",
      "en": "Play now"
    },
    "poster": "./cartridges/squeek-grove.webp"
  },
  "mulight-sfx": {
    "keys": "音效 贴耳掠风 甩镜 600 环境声 拟音 配音 气泡 低频 提示词 采样 sfx foley sound audio",
    "how": {
      "zh": "搜「贴耳掠风」试听 11 号。把 0.455 秒的绿色标记对齐甩镜动作，或者复制配音效指令给 Codex。",
      "en": "Find #11 in the library. Align its green marker at 0.455 s to a whip pan or copy the cue prompt into Codex."
    },
    "topics": [
      "sound-effects",
      "sfx",
      "sound-design",
      "foley",
      "audio-library",
      "video-editing",
      "wav",
      "mp3",
      "prompt-library"
    ],
    "label": {
      "zh": "打开音效库",
      "en": "Listen online"
    },
    "poster": "./cartridges/mulight-sfx.webp"
  },
  "liujing-360": {
    "keys": "全景 建筑 影片 电影 360 6k 科隆 漫游 全景视频 panorama film",
    "how": {
      "zh": "从「章节」跳到科隆大教堂。向下拖动视角找广场里的倒影，双击回到原运镜。加载慢时选流畅模式。",
      "en": "Jump to Cologne Cathedral. Look for the reflection in the square and double-tap to resume the camera path. Try mobile quality if playback stalls."
    },
    "topics": [
      "360-video",
      "panorama",
      "panoramic-video",
      "6k",
      "architecture",
      "av1",
      "immersive-video",
      "video-player"
    ],
    "label": {
      "zh": "进入全景",
      "en": "Watch in 360°"
    },
    "poster": "./cartridges/liujing-360.webp"
  },
  "cyber-pulse-apex-titan": {
    "keys": "太空 飞船 割草 射击 生存 弹幕 街机 冲榜 赛博 无尽 shooter arcade survival",
    "how": {
      "zh": "先选标准难度和 3 分钟冲榜。鼠标左键长按走位、右键冲刺。切成 WASD 后用 Shift 冲刺，结算后去军械库强化。",
      "en": "Try a three-minute run on Standard. Hold left click to move and right-click to dash. In WASD mode, dash with Shift. Visit the armory after the run."
    },
    "topics": [
      "browser-game",
      "html5-game",
      "arcade-game",
      "bullet-hell",
      "survival-game",
      "shooter",
      "javascript",
      "canvas-game",
      "single-file"
    ],
    "label": {
      "zh": "立即开玩",
      "en": "Play now"
    },
    "poster": "./cartridges/cyber-pulse-apex-titan.webp"
  },
  "blender-kitchen": {
    "keys": "厨房 室内 家装 建模 渲染 布光 三维 3d blender kitchen cycles",
    "how": {
      "zh": "先看厨房演示，再打开 PROMPT.md。试着只改橱柜材质，保留机位和灯光，在本地 Blender 对比两次预览。",
      "en": "Watch the kitchen demo and open PROMPT.md. Change the cabinetry material, keep the camera and lighting fixed and compare two Blender previews."
    },
    "topics": [
      "blender",
      "blender-3d",
      "cycles",
      "interior-design",
      "kitchen",
      "architecture",
      "3d-modeling",
      "archviz",
      "prompt-engineering"
    ],
    "label": {
      "zh": "下载原片",
      "en": "Download MP4"
    },
    "poster": "./cartridges/blender-kitchen.webp",
    "movie": "./cartridges/blender-kitchen.mp4",
    "duration": "0:27",
    "link": "https://github.com/HeyMulight/blender-kitchen/raw/refs/heads/main/media/kitchen-demo.mp4"
  },
  "human-social-copy": {
    "keys": "中文写作 推文 文案 改写 口吻 文风 社交媒体 copywriting threads",
    "how": {
      "zh": "先读一组改写对照，只给三条产品事实。让助手写两个开头，逐句检查有没有新增未经证实的体验。",
      "en": "Read a before-and-after example. Supply three facts, compare two opening lines and check every claim against the notes."
    },
    "topics": [
      "ai-agent",
      "chinese",
      "claude-code",
      "copywriting",
      "hermes-agent",
      "humanize",
      "social-media",
      "writing-tool",
      "agent-skills",
      "prompt-engineering",
      "chinese-writing",
      "codex",
      "content-creation"
    ],
    "label": {
      "zh": "打开体验",
      "en": "Open live"
    },
    "poster": "./cartridges/human-social-copy.svg"
  },
  "clip-workbench": {
    "keys": "切片 拼接 剪辑 片段 时间戳 视频 合集 剪视频 高光 ffmpeg clips trim",
    "how": {
      "zh": "选一段超过 40 秒的自有视频。分两行填 00:03-00:09 和 00:20-00:26，点「开始剪辑并拼接」，对比两个片段和合成结果。",
      "en": "Choose a video you own over 40 seconds long. Enter 00:03-00:09 and 00:20-00:26 on separate lines, then compare the clips with the stitched result."
    },
    "topics": [
      "video-editing",
      "ffmpeg",
      "ffmpeg-wasm",
      "video-trimmer",
      "video-cutter",
      "video-processing",
      "browser-tool",
      "python",
      "javascript"
    ],
    "label": {
      "zh": "打开体验",
      "en": "Open live"
    },
    "poster": "./cartridges/clip-workbench.svg"
  },
  "city-forge-studio": {
    "keys": "城市 天气 积木 建造 建筑 数字孪生 沙盘 三维 city builder digital twin",
    "how": {
      "zh": "从空场景依次加「空中花园」和「光伏冠层」。总能耗从 4 变成 −24 MW，再切到雨天看同一座塔。",
      "en": "Add a Sky Garden and a Solar Crown to an empty lot. Watch energy move from 4 to −24 MW, then switch to rain."
    },
    "topics": [
      "3d",
      "city-builder",
      "digital-twin",
      "react",
      "sci-fi",
      "tailwindcss",
      "threejs",
      "visualization",
      "vite",
      "procedural-generation",
      "city-simulation",
      "3d-visualization",
      "webgl"
    ],
    "label": {
      "zh": "搭建城市",
      "en": "Build a city"
    },
    "poster": "./cartridges/city-forge-studio.svg"
  },
  "gpt63-blender-render-rules": {
    "keys": "渲染 运镜 分镜 布光 电影 建模 提示词 质检 三维 blender cycles prompt render",
    "how": {
      "zh": "选一个镜头套用四条规则。先检查前、中、后三张预览的比例、阴影和穿模，再决定是否渲染整段。",
      "en": "Apply the four rules to one shot. Compare scale, shadows and intersections in three test frames before rendering the sequence."
    },
    "topics": [
      "blender",
      "cycles",
      "rendering",
      "3d-rendering",
      "prompt-engineering",
      "codex",
      "agent-skills",
      "lookdev"
    ],
    "label": {
      "zh": "打开体验",
      "en": "Open live"
    },
    "poster": "./cartridges/gpt63-blender-render-rules.svg"
  },
  "hot-tools-tweet": {
    "keys": "热门 工具 教程 推文 发现 自动化 推送 热榜 telegram tutorial hermes",
    "how": {
      "zh": "先打开示例，挑一个工具写下使用场景、操作和结果。只生成草稿，检查网址和步骤后再考虑推送。",
      "en": "Open a sample and pick one tool. Draft a use case, steps and outcome. Check links and instructions before enabling delivery."
    },
    "topics": [
      "ai-agent",
      "automation",
      "chinese",
      "hermes-agent",
      "hot-tools",
      "social-media",
      "telegram-bot",
      "tool-discovery",
      "tutorial",
      "agent-skills",
      "content-curation",
      "github-trending",
      "python"
    ],
    "label": {
      "zh": "打开体验",
      "en": "Open live"
    },
    "poster": "./cartridges/hot-tools-tweet.svg"
  },
  "creator-style-brain": {
    "keys": "文风 风格 写作 选题 脚本 字幕 复盘 创作者 工具 风格分析 style writing creator",
    "how": {
      "zh": "先看三篇样稿生成的风格报告，再打开草稿检查。对照「旨在」和「赋能」两处提示，判断哪些该保留。",
      "en": "Read the profile built from three samples, then inspect the two flagged phrases in the draft. Decide which edits fit your voice."
    },
    "topics": [
      "writing-tools",
      "text-analysis",
      "writing-style",
      "content-creation",
      "python",
      "offline-first",
      "agent-skills",
      "chinese-nlp"
    ],
    "label": {
      "zh": "打开体验",
      "en": "Open live"
    },
    "poster": "./cartridges/creator-style-brain.svg"
  },
  "agent-id-hunter": {
    "keys": "活动 追踪 筛选 资格 只读 白名单 币安 线索 agent id hunter",
    "how": {
      "zh": "打开活动样例，找原始链接和截止时间，再看规则是否明确要求持有 .ai。把缺少依据的条件留在待核对清单。",
      "en": "Review the example source and deadline. Check whether .ai ownership is explicitly required and flag any conditions that lack evidence."
    },
    "topics": [
      "agent-id",
      "binance",
      "bnb-chain",
      "web3",
      "agent-skills",
      "python",
      "monitoring",
      "github-actions"
    ],
    "label": {
      "zh": "打开体验",
      "en": "Open live"
    },
    "poster": "./cartridges/agent-id-hunter.svg"
  },
  "elysium-radar": {
    "keys": "雷达 只读 监控 新币 链上 工厂 事件 99901 404 elysium radar",
    "how": {
      "zh": "面板中点「检查主网」，确认显示 99901 后选「仅运行一次」。先查看本地事件或错误记录，无需先配通知。",
      "en": "Use the network check to verify 99901. Run a single scan and inspect local events or error details before configuring alerts."
    },
    "topics": [
      "elysium",
      "erc404",
      "blockchain-monitoring",
      "web3",
      "json-rpc",
      "python",
      "tkinter",
      "event-monitoring"
    ],
    "label": {
      "zh": "打开体验",
      "en": "Open live"
    },
    "poster": "./cartridges/elysium-radar.svg"
  },
  "binance-wallet-multi": {
    "keys": "多钱包 会话 地址 编号 钱包 只读 币安 wallet profiles binance",
    "how": {
      "zh": "先读请求示例，区分「查状态」和「核对完整地址」。同一编号必须对应预期地址，遇到不一致就停下。",
      "en": "Compare the status and address examples. Check that the full address matches the intended profile before going further."
    },
    "topics": [
      "agentic-wallet",
      "binance",
      "multi-wallet",
      "agent-skills",
      "python",
      "cli",
      "wallet-management"
    ],
    "label": {
      "zh": "打开体验",
      "en": "Open live"
    },
    "poster": "./cartridges/binance-wallet-multi.svg"
  },
  "bsc-mint-preflight": {
    "keys": "预检 合约 铸造 白名单 资格 只读 BSC mint preflight rpc",
    "how": {
      "zh": "对照示例检查价格、开放时间和资格三个字段。缺少证据的项目保留为待核实，不连接钱包也能先读示例。",
      "en": "Read the examples for price, eligibility and opening time. Keep missing evidence marked as unresolved. The examples need no wallet."
    },
    "topics": [
      "bsc",
      "bnb-chain",
      "web3",
      "mint",
      "nft",
      "smart-contracts",
      "agent-skills",
      "python",
      "rpc"
    ],
    "label": {
      "zh": "打开体验",
      "en": "Open live"
    },
    "poster": "./cartridges/bsc-mint-preflight.svg"
  },
  "banker-lab": {
    "keys": "稀释 研究 荷兰拍 拍卖 推演 模型 份额 simulation auction standard reserve",
    "how": {
      "zh": "在示例中保持自己的份额为 1，把总数从 1,000 改成 4,600。比较两次占比。这是模型假设，和实时行情无关。",
      "en": "Hold one unit and change the total from 1,000 to 4,600. Compare the two shares. These are model assumptions, not market observations."
    },
    "topics": [
      "simulation",
      "typescript",
      "economic-modeling",
      "tokenomics",
      "dutch-auction",
      "mechanism-design",
      "web3"
    ],
    "label": {
      "zh": "打开体验",
      "en": "Open live"
    },
    "poster": "./cartridges/banker-lab.svg"
  },
  "fomo-firewall": {
    "keys": "冷静 风险 冲动 分析 演示 模拟 情绪 fomo risk mock",
    "how": {
      "zh": "确认页面标明 DEMO DATA 后，对比 PONS 与 BNB 两个模拟情景，查看哪些因素拉开了分数。只看分析，无需下单。",
      "en": "Look for DEMO DATA first. Compare the mock PONS and BNB cases, then inspect the factors behind each score. No order is needed."
    },
    "topics": [
      "risk-management",
      "binance",
      "typescript",
      "nextjs",
      "ai-agent",
      "explainable-ai",
      "fintech",
      "trading-psychology"
    ],
    "label": {
      "zh": "打开体验",
      "en": "Open live"
    },
    "poster": "./cartridges/fomo-firewall.svg"
  }
};
