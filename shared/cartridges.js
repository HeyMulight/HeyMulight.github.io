import { PROJECTS, getLang, setLang, syncLiveStars } from '../data/projects.js?v=ml25';
import { CARTRIDGES } from '../data/cartridges.js?v=ml25';

const order = new Map(Object.keys(CARTRIDGES).map((id, i) => [id, i]));
const projects = PROJECTS.map(p => {
  const g = CARTRIDGES[p.id] || {};
  const url = g.link || p.demoUrl;
  return {
    ...p, ...g,
    poster: g.poster || './og-cover.png',
    keys: g.keys || '', topics: g.topics || [],
    how: g.how || {zh:'打开 GitHub，查看项目的使用说明。',en:'Open the GitHub project for a walkthrough.'},
    label: g.label || {zh:'打开体验',en:'Open live'},
    demoUrl: /^https?:[/][/]/i.test(url) ? url : ''
  };
}).sort((a,b)=>(order.get(a.id) ?? Infinity) - (order.get(b.id) ?? Infinity));

const categories=[['all','全部','All'],['visual','3D 与视听','3D & film'],['game','独立游戏','Games'],['ai','AI 与创作','AI & writing'],['web3','Web3 工具','Web3']];
const other=[['','主站','Home'],['02-hardware.html','硬件台','Hardware'],['08-os.html','桌面 OS','Desktop'],['13-physics.html','物理池','Physics'],['14-fluid.html','纯光场','Fluid']];
const $=id=>document.getElementById(id), q=$('q'),rack=$('rack'),dock=$('dock'),mobile=matchMedia('(max-width:1000px)');
let lang=getLang(),category='all',loaded=location.hash.slice(1)||projects[0].id,shown=[],last=null;
const T=(zh,en)=>lang==='zh'?zh:en, clean=s=>s.normalize('NFKC').toLowerCase().replace(/[ _·.°/，,:：-]/g,'');
const search=p=>clean([p.id,p.title.zh,p.title.en,p.desc.zh,p.desc.en,p.kind.zh,p.kind.en,p.code,p.keys,p.topics.join(' '),p.lang,...categories.find(c=>c[0]===p.category).slice(1)].join(' '));
const index=new Map(projects.map(p=>[p.id,search(p)]));
function node(tag,cls,text){let el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el}
function link(p,label){let el=node('a','',label+' ↗');el.href=p;el.target='_blank';el.rel='noreferrer';return el}
function makeCart(p){
 const b=node('button','cart');b.dataset.id=p.id;b.style.setProperty('--a',p.accent);b.setAttribute('aria-pressed',String(loaded===p.id));b.setAttribute('aria-label',p.title[lang]);
 const body=node('span','sticker'),art=node('span','art'),pic=new Image();pic.alt='';pic.src=p.poster;if(p.poster.endsWith('.svg'))pic.className='illustration';pic.decoding='async';art.append(pic);
 let info=node('span','caption'),meta=node('span','serial');meta.append(node('span','',p.code),node('span',p.demoUrl?'state':'',p.demoUrl?(p.movie?'FILM':p.code==='ML-08'?'MP4':'LIVE'):'GITHUB'));
 info.append(node('span','title',p.title[lang]),node('span','kind',p.kind[lang]),meta);body.append(art,info);b.append(node('span','grip'),body,node('span','pins'));
 b.onclick=()=>{last=b;select(p,true);if(mobile.matches)openReader()};return b;
}
function openReader(){
 if(!shown.length)return;
 dock.classList.add('open');document.body.classList.add('modal');dock.setAttribute('role','dialog');dock.setAttribute('aria-modal','true');
 document.querySelectorAll('header,.hero,.filters,#rack,.foot').forEach(node=>node.inert=true);$('close').focus()
}
function closeReader(){
 const wasOpen=dock.classList.contains('open');dock.classList.remove('open');document.body.classList.remove('modal');dock.removeAttribute('role');dock.removeAttribute('aria-modal');document.querySelectorAll('header,.hero,.filters,#rack,.foot').forEach(node=>node.inert=false);if(wasOpen&&last?.isConnected)last.focus({preventScroll:true})
}
function select(p,remember=false){
 if(!p)return;
 loaded=p.id;
 if(remember && location.hash!=='#'+p.id)history.replaceState(null,'','#'+p.id);
 $('watch').hidden=!p.movie;
 $('watch').textContent=(p.id==='blender-kitchen'?T('▶  播放演示','▶  Watch demo'):T('▶  播放短片','▶  Watch film'))+(p.duration?'  ·  '+p.duration:'');
 rack.querySelectorAll('.cart').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===loaded)));
 dock.style.setProperty('--a',p.accent);
 $('slot').textContent=p.code+'    /    '+String(shown.indexOf(p)+1).padStart(2,'0')+' · '+shown.length;
 $('view').src=p.poster;$('view').alt=p.title[lang];$('view').className=p.poster.endsWith('.svg')?'icon':'';
 $('current').textContent=p.title[lang];
 $('spec').textContent=[p.kind[lang],p.lang,p.stars?'★ '+p.stars:''].filter(Boolean).join('   /   ');
 $('desc').textContent=p.desc[lang];
 $('guide').textContent=p.how[lang];
 $('howtitle').textContent=p.category==='game'?T('第一局怎么玩','How to play'):p.id==='nightfall-09'||p.id==='keel-breakwater'||p.id==='night-guy'?T('看哪一镜','Shot notes'):T('上手示例','Try it');
 let actions=$('cta');actions.replaceChildren();
 if(p.demoUrl)actions.append(link(mobile.matches&&p.mobile?p.mobile:p.demoUrl,p.label[lang]));
 if(p.guideUrl)actions.append(link(p.guideUrl,T('安装说明','Install guide')));
 if(p.downloadUrl)actions.append(link(p.downloadUrl,T('下载 ZIP','Download ZIP')));
 actions.append(link(p.repoUrl,p.demoUrl||p.guideUrl?'GitHub':T('打开 GitHub 使用说明','Read the GitHub guide')));
 $('tags').replaceChildren(...p.topics.slice(0,4).map(t=>{let b=node('button','',t);b.onclick=()=>{closeReader();category='all';q.value=t;render();q.focus();q.select()};return b}));
 $('next').disabled=$('prev').disabled=shown.length<=1;
 dock.querySelector('.reader').scrollTop=0;
}
function move(j){if(!shown.length)return;let n=shown.findIndex(p=>p.id===loaded);select(shown[(n+j+shown.length)%shown.length],true);if(!mobile.matches)rack.querySelector('[aria-pressed="true"]')?.scrollIntoView({block:'nearest'})}
function reset(){category='all';q.value='';render();q.focus()}
function render(){
 document.documentElement.lang=T('zh-CN','en');
 $('lang').textContent=T('中 / EN','EN / 中');$('name').textContent=T('实体卡带收藏柜','Cartridge archive');
 $('more').textContent=T('全部 GitHub 项目 ↗','All repositories ↗');$('modes').textContent=T('其他展厅 ▾','Explore ▾');
 $('other').replaceChildren(...other.map(x=>Object.assign(node('a','',T(x[1],x[2])),{href:'./'+x[0]})));
 q.placeholder=T('搜索游戏、音效、机甲、Blender…','Search games, sound, Blender…');q.setAttribute('aria-label',T('搜索作品','Search projects'));
 $('prev').ariaLabel=T('上一盒','Previous');$('next').ariaLabel=T('下一盒','Next');$('expand').ariaLabel=T('放大配图','Enlarge');$('clear').ariaLabel=T('清空','Clear');$('close').ariaLabel=T('关闭','Close');
 const keys=q.value.trim().split(/\s+/).map(clean).filter(Boolean);
 const match=projects.filter(p=>keys.every(k=>index.get(p.id).includes(k)));
 shown=match.filter(p=>category==='all'||p.category===category);
 $('labels').replaceChildren(...categories.map(([id,z,e])=>{
 const b=node('button','',T(z,e));b.setAttribute('aria-pressed',String(category===id));b.append(node('small','',match.filter(p=>id==='all'||p.category===id).length));b.onclick=()=>{category=id;render();$('labels').querySelector('[aria-pressed=true]').focus({preventScroll:true})};return b}));
 $('count').textContent=shown.length+' / '+projects.length+T(' 盒',' ITEMS');
 $('clear').hidden=!q.value;$('slash').hidden=!!q.value;
 rack.replaceChildren(...shown.map(makeCart));dock.hidden=!shown.length;
 if(!shown.length){const box=node('div','empty',T('没有匹配的卡带。试试「游戏」「机甲」或「音效」。','No matches. Try “game” or “sound”.'));let btn=node('button','',T('显示全部','Reset filters'));btn.onclick=reset;box.append(document.createElement('br'),btn);rack.append(box);return}
 const current=shown.find(p=>p.id===loaded);
 select(current || shown[0], !current || keys.length>0 || category!=='all');
}
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);$('close').onclick=closeReader;dock.onclick=e=>{if(e.target===dock)closeReader()};
$('lang').onclick=()=>{lang=lang==='zh'?'en':'zh';setLang(lang);render()};q.oninput=render;$('clear').onclick=()=>{q.value='';render();q.focus()};
$('expand').onclick=()=>{$('full').src=$('view').src;$('ztitle').textContent=$('full').alt=$('current').textContent;$('zoom').showModal()};$('hidezoom').onclick=()=>$('zoom').close();
mobile.addEventListener('change',()=>{closeReader();render()});
document.addEventListener('keydown',e=>{
 if(e.isComposing||e.ctrlKey||e.altKey||e.metaKey||$('zoom').open||$('cinema').open)return;
 if(e.key==='Escape'){if(dock.classList.contains('open'))closeReader();else if(q.value)reset();return}
 if(e.target===q){if(e.key==='Enter'&&shown.length){e.preventDefault();rack.querySelector('[aria-pressed=true]')?.click()}return}
 if(e.key==='/'&&!dock.classList.contains('open')){e.preventDefault();q.focus();return}
 if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&(!mobile.matches||dock.classList.contains('open'))){e.preventDefault();move(e.key==='ArrowRight'?1:-1);if(e.target.classList.contains('cart'))rack.querySelector('[aria-pressed=true]')?.focus()}
});

const cinema=$('cinema'), video=$('screen');
$('watch').onclick=()=>{
 const p=projects.find(x=>x.id===loaded);
 if(!p?.movie)return;
 $('cinema-title').textContent=p.title[lang];
 $('movie-error').hidden=true;
 video.poster=p.poster;
 video.replaceChildren();
 if(p.subtitles){
   const track=node('track');
   Object.assign(track,{kind:'captions',label:'中文 / English',srclang:'zh',src:p.subtitles,default:true});
   video.append(track);
 }
 video.src=p.movie;
 cinema.showModal();
 video.play().catch(()=>{ /* Keep native controls available when autoplay is restricted. */ });
};
video.onerror=()=>{
 if(!cinema.open)return;
 $('movie-error').hidden=false;
 $('movie-error').textContent=T('暂时不能播放，请关闭本窗口后使用下载按钮。','Playback failed. Close the player and use the download button.');
};
$('exit-film').onclick=()=>cinema.close();
cinema.onclose=()=>{video.pause();video.removeAttribute('src');video.replaceChildren();video.load()};
cinema.onclick=e=>{if(e.target===cinema)cinema.close()};
function showLinkedProject(){
 const requested=projects.find(p=>p.id===location.hash.slice(1));
 if(!requested)return;
 category='all';q.value='';loaded=requested.id;render();
 last=[...rack.children].find(b=>b.dataset.id===loaded);
 if(mobile.matches)openReader();
 else last?.scrollIntoView({block:'nearest'});
}
render();
if(location.hash)showLinkedProject();
window.addEventListener('hashchange',showLinkedProject);
syncLiveStars(()=>{
 for(const source of PROJECTS){
  const p=projects.find(x=>x.id===source.id);
  if(p)p.stars=source.stars;
 }
 const current=projects.find(x=>x.id===loaded);
 if(current)$('spec').textContent=[current.kind[lang],current.lang,current.stars?'★ '+current.stars:''].filter(Boolean).join('   /   ');
});
