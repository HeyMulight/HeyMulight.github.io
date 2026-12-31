import { getLang, setLang } from '../data/projects.js?v=ml25';

const UNIVERSES = [
  { id: 'main', href: './index.html', zh: '主站融合', en: 'Main Mix' },
  { id: '02', href: './02-hardware.html', zh: '硬件台', en: 'Hardware' },
  { id: '04', href: './04-cartridge.html', zh: '卡带柜', en: 'Cartridges' },
  { id: '08', href: './08-os.html', zh: '桌面OS', en: 'Web OS' },
  { id: '13', href: './13-physics.html', zh: '物理池', en: 'Physics' },
  { id: '14', href: './14-fluid.html', zh: '纯光场', en: 'Fluid' }
];

export function mountSwitcher(currentId) {
  const existing = document.getElementById('ml-proto-switcher');
  if (existing) existing.remove();

  const style = document.createElement('style');
  style.textContent = `
    #ml-proto-switcher {
      position: fixed;
      right: 16px;
      bottom: 16px;
      z-index: 9999;
      display: flex;
      align-items: center;
      gap: 3px;
      padding: 6px;
      border-radius: 999px;
      background: rgba(12, 14, 20, 0.84);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.38);
      font-family: system-ui, -apple-system, "Segoe UI", "PingFang SC", sans-serif;
      max-width: calc(100vw - 24px);
      overflow-x: auto;
      scrollbar-width: none;
    }
    #ml-proto-switcher::-webkit-scrollbar { display: none; }
    #ml-proto-switcher .ml-label {
      font-size: 11px;
      font-weight: 600;
      color: rgba(255, 255, 255, 0.45);
      padding: 0 6px 0 10px;
      white-space: nowrap;
      user-select: none;
    }
    #ml-proto-switcher a,
    #ml-proto-switcher button {
      appearance: none;
      border: 0;
      background: transparent;
      color: rgba(244, 244, 245, 0.78);
      font-size: 12px;
      font-weight: 500;
      line-height: 1;
      padding: 8px 11px;
      border-radius: 999px;
      text-decoration: none;
      white-space: nowrap;
      cursor: pointer;
      transition: background-color 150ms ease, color 150ms ease;
    }
    #ml-proto-switcher a:hover,
    #ml-proto-switcher button:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.11);
    }
    #ml-proto-switcher a[aria-current="page"] {
      background: #ffffff;
      color: #090a0f;
      font-weight: 700;
    }
    #ml-proto-switcher .ml-sep {
      width: 1px;
      height: 16px;
      background: rgba(255, 255, 255, 0.16);
      margin: 0 2px;
      flex-shrink: 0;
    }
    #ml-proto-switcher .ml-lang {
      background: rgba(255, 255, 255, 0.08);
      color: #ffffff;
      font-variant-numeric: tabular-nums;
    }
    @media (max-width: 640px) {
      #ml-proto-switcher {
        left: 12px;
        right: 12px;
        bottom: 12px;
        max-width: none;
        padding: 5px 6px;
        gap: 2px;
      }
      #ml-proto-switcher .ml-label { display: none; }
      #ml-proto-switcher a,
      #ml-proto-switcher button {
        font-size: 12px;
        padding: 7px 9px;
      }
      #ml-proto-switcher .ml-lang {
        position: sticky;
        right: 0;
        background: #171a24;
        box-shadow: -8px 0 12px rgba(12, 14, 20, 0.9);
      }
    }
    @media (max-width: 520px) {
      #ml-proto-switcher { left:6px; right:6px; padding:4px; gap:0; justify-content:space-between; }
      #ml-proto-switcher a, #ml-proto-switcher button { font-size:clamp(11px,3vw,12px); padding:10px 4px; }
      #ml-proto-switcher .ml-sep { display:none; }
      #ml-proto-switcher .ml-lang { position:static; box-shadow:none; }
      #ml-proto-switcher a { font-size:0; }
      #ml-proto-switcher a::before { content:attr(data-short); font-size:clamp(11px,3vw,12px); }
    }
  `;
  document.head.appendChild(style);

  const nav = document.createElement('nav');
  nav.id = 'ml-proto-switcher';
  nav.setAttribute('aria-label', 'Parallel Universe Mode Switcher');

  function render() {
    const lang = getLang();
    const active = currentId === 'hub' ? 'main' : currentId;
    nav.innerHTML = `
      <span class="ml-label">${lang === 'zh' ? '切换形态' : 'Mode'}</span>
      ${UNIVERSES.map((u,i) => `<a href="${u.href}" aria-label="${u[lang]}" data-short="${(lang === 'zh' ? ['主站','硬件','卡带','桌面','物理','光场'] : ['Home','Deck','Cards','OS','Pit','Light'])[i]}" ${active === u.id ? 'aria-current="page"' : ''}>${u[lang]}</a>`).join('')}
      <span class="ml-sep" aria-hidden="true"></span>
      <button type="button" class="ml-lang" id="ml-lang-toggle">${lang === 'zh' ? '中 / EN' : 'EN / 中'}</button>
    `;
    nav.querySelector('#ml-lang-toggle').addEventListener('click', () => {
      setLang(getLang() === 'zh' ? 'en' : 'zh');
    });
  }

  render();
  window.addEventListener('mulight:langchange', render);
  document.body.appendChild(nav);
}
