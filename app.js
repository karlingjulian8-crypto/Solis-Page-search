'use strict';

/* ============== CONFIGURAÇÃO DE TEMAS ============== */
const THEME_CONFIG = {
  gold: {
    name: 'Dourado',
    themeColor: '#090908',
    dustPalette: [
      [255, 224, 148],
      [244, 206, 118],
      [231, 185, 86],
      [255, 241, 198],
      [206, 152, 54]
    ],
    ribbon: [244, 212, 126],
    ribbonBright: [255, 232, 168],
    ribbonDeep: [196, 142, 46]
  },
  amber: {
    name: 'Âmbar',
    themeColor: '#0b0706',
    dustPalette: [
      [254, 215, 170],
      [251, 146, 60],
      [245, 158, 11],
      [255, 237, 213],
      [217, 119, 6]
    ],
    ribbon: [245, 158, 11],
    ribbonBright: [254, 215, 170],
    ribbonDeep: [180, 83, 9]
  },
  silver: {
    name: 'Prateado',
    themeColor: '#08090c',
    dustPalette: [
      [241, 245, 249],
      [203, 213, 225],
      [148, 163, 184],
      [255, 255, 255],
      [125, 145, 175]
    ],
    ribbon: [203, 213, 225],
    ribbonBright: [241, 245, 249],
    ribbonDeep: [100, 116, 139]
  }
};

/* ============== BANDEIRAS SVG E PAÍSES ============== */
const COUNTRIES = [
  { code:'BR', name:'Brasil', lang:'pt-BR', ddg:'br-pt', qwant:'pt_BR', brave:'br', yahoo:'br',
    svg:`<svg viewBox="0 0 36 36"><rect width="36" height="36" fill="#009c3b"/><polygon points="18,6 31,18 18,30 5,18" fill="#ffdf00"/><circle cx="18" cy="18" r="6" fill="#002776"/><path d="M12.5 16.5c3.5-1.2 7.8-.4 11 1.6" stroke="#fff" stroke-width="1.3" fill="none"/></svg>` },
  { code:'US', name:'Estados Unidos', lang:'en-US', ddg:'us-en', qwant:'en_US', brave:'us', yahoo:'us',
    svg:`<svg viewBox="0 0 36 36"><rect width="36" height="36" fill="#fff"/><g fill="#b22234"><rect y="0" width="36" height="3"/><rect y="6" width="36" height="3"/><rect y="12" width="36" height="3"/><rect y="18" width="36" height="3"/><rect y="24" width="36" height="3"/><rect y="30" width="36" height="3"/></g><rect width="17" height="18" fill="#3c3b6e"/><g fill="#fff"><circle cx="4" cy="4" r="1"/><circle cx="8.5" cy="4" r="1"/><circle cx="13" cy="4" r="1"/><circle cx="6.2" cy="8.5" r="1"/><circle cx="10.8" cy="8.5" r="1"/><circle cx="4" cy="13" r="1"/><circle cx="8.5" cy="13" r="1"/><circle cx="13" cy="13" r="1"/></g></svg>` },
  { code:'PT', name:'Portugal', lang:'pt-PT', ddg:'pt-pt', qwant:'pt_PT', brave:'pt', yahoo:'pt',
    svg:`<svg viewBox="0 0 36 36"><rect width="14" height="36" fill="#006600"/><rect x="14" width="22" height="36" fill="#ff0000"/><circle cx="14" cy="18" r="6" fill="#ffcc00"/><rect x="11.5" y="15" width="5" height="6" rx="1.5" fill="#d80027"/><rect x="12.7" y="16.2" width="2.6" height="3.6" fill="#fff"/></svg>` },
  { code:'GB', name:'Reino Unido', lang:'en-GB', ddg:'uk-en', qwant:'en_GB', brave:'gb', yahoo:'uk',
    svg:`<svg viewBox="0 0 36 36"><rect width="36" height="36" fill="#012169"/><path d="M0 0l36 36M36 0L0 36" stroke="#fff" stroke-width="6"/><path d="M0 0l36 36M36 0L0 36" stroke="#c8102e" stroke-width="3"/><path d="M18 0v36M0 18h36" stroke="#fff" stroke-width="9"/><path d="M18 0v36M0 18h36" stroke="#c8102e" stroke-width="5"/></svg>` },
  { code:'ES', name:'Espanha', lang:'es-ES', ddg:'es-es', qwant:'es_ES', brave:'es', yahoo:'es',
    svg:`<svg viewBox="0 0 36 36"><rect width="36" height="36" fill="#aa151b"/><rect y="9" width="36" height="18" fill="#f1bf00"/><rect x="9" y="14" width="5" height="8" rx="1.5" fill="#aa151b"/></svg>` },
  { code:'FR', name:'França', lang:'fr-FR', ddg:'fr-fr', qwant:'fr_FR', brave:'fr', yahoo:'fr',
    svg:`<svg viewBox="0 0 36 36"><rect width="12" height="36" fill="#0055a4"/><rect x="12" width="12" height="36" fill="#fff"/><rect x="24" width="12" height="36" fill="#ef4135"/></svg>` },
  { code:'DE', name:'Alemanha', lang:'de-DE', ddg:'de-de', qwant:'de_DE', brave:'de', yahoo:'de',
    svg:`<svg viewBox="0 0 36 36"><rect width="36" height="12" fill="#111"/><rect y="12" width="36" height="12" fill="#dd0000"/><rect y="24" width="36" height="12" fill="#ffce00"/></svg>` },
  { code:'IT', name:'Itália', lang:'it-IT', ddg:'it-it', qwant:'it_IT', brave:'it', yahoo:'it',
    svg:`<svg viewBox="0 0 36 36"><rect width="12" height="36" fill="#009246"/><rect x="12" width="12" height="36" fill="#fff"/><rect x="24" width="12" height="36" fill="#ce2b37"/></svg>` },
  { code:'JP', name:'Japão', lang:'ja-JP', ddg:'jp-jp', qwant:'ja_JP', brave:'jp', yahoo:'jp',
    svg:`<svg viewBox="0 0 36 36"><rect width="36" height="36" fill="#fff"/><circle cx="18" cy="18" r="8" fill="#bc002d"/></svg>` },
  { code:'CA', name:'Canadá', lang:'en-CA', ddg:'ca-en', qwant:'en_CA', brave:'ca', yahoo:'ca',
    svg:`<svg viewBox="0 0 36 36"><rect width="10" height="36" fill="#d80621"/><rect x="10" width="16" height="36" fill="#fff"/><rect x="26" width="10" height="36" fill="#d80621"/><polygon points="18,10 20,15 24,14 21,18 23,21 19,20 19,25 17,25 17,20 13,21 15,18 12,14 16,15" fill="#d80621"/></svg>` },
  { code:'AR', name:'Argentina', lang:'es-AR', ddg:'ar-es', qwant:'es_AR', brave:'ar', yahoo:'ar',
    svg:`<svg viewBox="0 0 36 36"><rect width="36" height="12" fill="#74acdf"/><rect y="12" width="36" height="12" fill="#fff"/><rect y="24" width="36" height="12" fill="#74acdf"/><circle cx="18" cy="18" r="3.6" fill="#f6b40e"/></svg>` },
  { code:'MX', name:'México', lang:'es-MX', ddg:'mx-es', qwant:'es_MX', brave:'mx', yahoo:'mx',
    svg:`<svg viewBox="0 0 36 36"><rect width="12" height="36" fill="#006847"/><rect x="12" width="12" height="36" fill="#fff"/><rect x="24" width="12" height="36" fill="#ce1126"/><circle cx="18" cy="18" r="3.2" fill="#7a4b26"/></svg>` },
  { code:'CH', name:'Suíça', lang:'de-CH', ddg:'ch-de', qwant:'de_CH', brave:'ch', yahoo:'ch',
    svg:`<svg viewBox="0 0 36 36"><rect width="36" height="36" fill="#d52b1e"/><rect x="15" y="8" width="6" height="20" fill="#fff"/><rect x="8" y="15" width="20" height="6" fill="#fff"/></svg>` },
  { code:'KR', name:'Coreia do Sul', lang:'ko-KR', ddg:'kr-kr', qwant:'ko_KR', brave:'kr', yahoo:'us',
    svg:`<svg viewBox="0 0 36 36"><rect width="36" height="36" fill="#fff"/><path d="M18 10a8 8 0 0 1 0 16 4 4 0 0 1 0-8 4 4 0 0 0 0-8Z" fill="#cd2e3a"/><path d="M18 26a8 8 0 0 1 0-16 4 4 0 0 1 0 8 4 4 0 0 0 0 8Z" fill="#0047a0"/></svg>` },
  { code:'AU', name:'Austrália', lang:'en-AU', ddg:'au-en', qwant:'en_AU', brave:'au', yahoo:'au',
    svg:`<svg viewBox="0 0 36 36"><rect width="36" height="36" fill="#00008b"/><rect width="18" height="16" fill="#012169"/><path d="M9 0v16M0 8h18" stroke="#fff" stroke-width="3.5"/><path d="M9 0v16M0 8h18" stroke="#c8102e" stroke-width="1.8"/><g fill="#fff"><circle cx="26" cy="11" r="1.5"/><circle cx="29" cy="18" r="1.3"/><circle cx="25" cy="24" r="1.6"/><circle cx="11" cy="26" r="2.2"/></g></svg>` },
  { code:'NL', name:'Países Baixos', lang:'nl-NL', ddg:'nl-nl', qwant:'nl_NL', brave:'nl', yahoo:'nl',
    svg:`<svg viewBox="0 0 36 36"><rect width="36" height="12" fill="#ae1c28"/><rect y="12" width="36" height="12" fill="#fff"/><rect y="24" width="36" height="12" fill="#21468b"/></svg>` },
  { code:'GL', name:'Global (Sem região)', lang:'en', ddg:'wt-wt', qwant:'en_US', brave:'ALL', yahoo:'us',
    svg:`<svg viewBox="0 0 36 36"><rect width="36" height="36" fill="#18222c"/><circle cx="18" cy="18" r="11" fill="none" stroke="currentColor" stroke-width="1.8"/><ellipse cx="18" cy="18" rx="5.5" ry="11" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="7" y1="18" x2="29" y2="18" stroke="currentColor" stroke-width="1.4"/><line x1="9" y1="12.5" x2="27" y2="12.5" stroke="currentColor" stroke-width="1.1"/><line x1="9" y1="23.5" x2="27" y2="23.5" stroke="currentColor" stroke-width="1.1"/></svg>` }
];

/* ============== ATALHOS DE RÓTULO (!BANGS) ============== */
const BANGS = {
  '!yt':   { name:'YouTube',   url: (q, c) => q ? `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}` + (c.code !== 'GL' ? `&gl=${c.code}` : '') : 'https://www.youtube.com' },
  '!maps': { name:'Mapas',     url: (q, c) => q ? `https://www.google.com/maps/search/${encodeURIComponent(q)}?hl=${encodeURIComponent(c.lang)}` : 'https://www.google.com/maps' },
  '!img':  { name:'Imagens',   url: (q, c) => q ? `https://search.brave.com/images?q=${encodeURIComponent(q)}&country=${encodeURIComponent(c.brave)}` : 'https://search.brave.com/images' },
  '!w':    { name:'Wikipedia', url: (q, c) => { const l = (c.lang || 'pt').split('-')[0]; return q ? `https://${l}.wikipedia.org/w/index.php?search=${encodeURIComponent(q)}` : `https://${l}.wikipedia.org`; } },
  '!gh':   { name:'GitHub',    url: (q)    => q ? `https://github.com/search?q=${encodeURIComponent(q)}` : 'https://github.com' },
  '!tr':   { name:'Tradutor',  url: (q, c) => `https://translate.google.com/?sl=auto&tl=${encodeURIComponent((c.lang || 'pt').split('-')[0])}&text=${encodeURIComponent(q)}&op=translate` },
  '!news': { name:'Notícias',  url: (q, c) => q ? `https://search.brave.com/news?q=${encodeURIComponent(q)}&country=${encodeURIComponent(c.brave)}` : 'https://search.brave.com/news' },
  '!eco':  { name:'Ecosia',    url: (q)    => q ? `https://www.ecosia.org/search?q=${encodeURIComponent(q)}` : 'https://www.ecosia.org' }
};

/* Sugestões locais úteis (sem enviar dados para terceiros) */
const LOCAL_IDEAS = [
  'previsão do tempo hoje',
  'notícias de tecnologia',
  'cotação do dólar hoje',
  'tradutor inglês português',
  'como melhorar a privacidade online',
  `calendário ${new Date().getFullYear()} feriados`,
  'receitas rápidas e práticas',
  'filmes em cartaz',
  'músicas para focar',
  'mapa da minha cidade',
  'youtube.com',
  'github.com',
  'wikipedia.org',
  'mail.proton.me'
];

const TRACKING_PARAMS = new Set([
  'utm_source','utm_medium','utm_campaign','utm_term','utm_content','utm_id',
  'fbclid','gclid','dclid','msclkid','yclid','igshid','mc_cid','mc_eid',
  'ref','ref_src','si','feature','spm','_hsenc','_hsmi','mkt_tok'
]);

const DEFAULT_DIALS = [
  { name:'YouTube', url:'https://www.youtube.com' },
  { name:'Wikipedia', url:'https://pt.wikipedia.org' },
  { name:'GitHub', url:'https://github.com' },
  { name:'Proton', url:'https://mail.proton.me' },
  { name:'Brave', url:'https://search.brave.com' }
];

const DEFAULT_STATE = {
  theme: 'gold',
  userName: '',
  showGreeting: true,
  country: 'BR',
  engine: 'brave',
  httpsOnly: true,
  cleanUrl: true,
  noRef: true,
  newTab: true,
  saveHistory: true,
  showDials: true,
  showSuggestions: true,
  bgAnim: true,
  introAnim: true,
  stats: { trackers: 0, https: 0, searches: 0 },
  dials: DEFAULT_DIALS,
  history: [],
  customBangs: [],
  notes: ''
};

const STORAGE_KEY = 'solis_app_v1';

function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('bay_ai_browser_v7');
    if(!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      theme: THEME_CONFIG[parsed.theme] ? parsed.theme : 'gold',
      stats: { ...DEFAULT_STATE.stats, ...(parsed.stats || {}) },
      dials: Array.isArray(parsed.dials) ? parsed.dials : structuredClone(DEFAULT_DIALS),
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, 60) : [],
      customBangs: Array.isArray(parsed.customBangs) ? parsed.customBangs.slice(0, 20) : [],
      notes: typeof parsed.notes === 'string' ? parsed.notes : ''
    };
  }catch{
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();
function saveState(){
  try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }catch{}
}


/* ============== POEIRA + ONDAS ESTILO PLAYSTATION (MULTI-TEMA) ============== */
const dustCanvas = document.getElementById('goldDust');
const dustCtx = dustCanvas.getContext('2d', { alpha: true });
let dustW = 0, dustH = 0, dustDpr = 1;
let particles = [];
let dustRaf = null;
let dustTime = 0;

function getThemePalette(){
  return (THEME_CONFIG[state.theme] || THEME_CONFIG.gold).dustPalette;
}

function createParticle(randomY = true){
  const layerRoll = Math.random();
  let kind = 'mote';
  if(layerRoll > 0.86) kind = 'bokeh';
  else if(layerRoll > 0.55) kind = 'spark';

  const r = kind === 'bokeh'
    ? 4 + Math.random() * 10
    : kind === 'spark'
      ? 1.2 + Math.random() * 2.1
      : 0.6 + Math.random() * 1.2;

  const speedY = kind === 'bokeh'
    ? 0.14 + Math.random() * 0.22
    : kind === 'spark'
      ? 0.24 + Math.random() * 0.42
      : 0.10 + Math.random() * 0.24;

  const speedX = (Math.random() - 0.35) * (kind === 'bokeh' ? 0.28 : 0.38);

  return {
    kind,
    x: Math.random() * dustW,
    y: randomY ? Math.random() * dustH : dustH + r * 3 + Math.random() * 40,
    r,
    vy: -speedY,
    vx: speedX,
    driftAmp: 0.18 + Math.random() * 0.55,
    driftFreq: 0.004 + Math.random() * 0.01,
    phase: Math.random() * Math.PI * 2,
    twinkleSpeed: 0.012 + Math.random() * 0.025,
    twinklePhase: Math.random() * Math.PI * 2,
    baseAlpha: kind === 'bokeh'
      ? 0.09 + Math.random() * 0.14
      : kind === 'spark'
        ? 0.38 + Math.random() * 0.48
        : 0.18 + Math.random() * 0.32,
    colorIdx: Math.floor(Math.random() * 5)
  };
}

function resizeDust(){
  dustDpr = Math.min(window.devicePixelRatio || 1, 2);
  dustW = window.innerWidth;
  dustH = window.innerHeight;
  dustCanvas.width = Math.floor(dustW * dustDpr);
  dustCanvas.height = Math.floor(dustH * dustDpr);
  dustCtx.setTransform(dustDpr, 0, 0, dustDpr, 0, 0);

  const targetCount = Math.min(130, Math.max(55, Math.floor((dustW * dustH) / 14500)));
  if(!particles.length){
    for(let i = 0; i < targetCount; i++) particles.push(createParticle(true));
  } else if(particles.length < targetCount){
    while(particles.length < targetCount) particles.push(createParticle(true));
  } else if(particles.length > targetCount){
    particles.length = targetCount;
  }
}

function drawPlayStationRibbon(t){
  const cfg = THEME_CONFIG[state.theme] || THEME_CONFIG.gold;
  const [r1, g1, b1] = cfg.ribbon;
  const [r2, g2, b2] = cfg.ribbonBright;
  const [r3, g3, b3] = cfg.ribbonDeep;

  dustCtx.save();
  dustCtx.globalCompositeOperation = 'lighter';
  const ribbons = [
    { yBase: dustH * 0.56, amp: 48, freq: 0.0022, speed: 0.006, width: 120, alpha: 0.036 },
    { yBase: dustH * 0.48, amp: 64, freq: 0.0017, speed: -0.0045, width: 85, alpha: 0.028 }
  ];
  for(const rb of ribbons){
    const grad = dustCtx.createLinearGradient(0, 0, dustW, 0);
    grad.addColorStop(0, `rgba(${r1},${g1},${b1},0)`);
    grad.addColorStop(0.25, `rgba(${r1},${g1},${b1},${rb.alpha})`);
    grad.addColorStop(0.55, `rgba(${r2},${g2},${b2},${rb.alpha * 1.3})`);
    grad.addColorStop(0.85, `rgba(${r3},${g3},${b3},${rb.alpha})`);
    grad.addColorStop(1, `rgba(${r1},${g1},${b1},0)`);

    dustCtx.beginPath();
    const step = Math.max(24, dustW / 40);
    for(let x = 0; x <= dustW + step; x += step){
      const y = rb.yBase
        + Math.sin(x * rb.freq + t * rb.speed) * rb.amp
        + Math.cos(x * rb.freq * 0.55 - t * rb.speed * 0.7) * (rb.amp * 0.45);
      if(x === 0) dustCtx.moveTo(x, y);
      else dustCtx.lineTo(x, y);
    }
    dustCtx.strokeStyle = grad;
    dustCtx.lineWidth = rb.width;
    dustCtx.lineCap = 'round';
    dustCtx.stroke();
  }
  dustCtx.restore();
}

function renderDustFrame(advance = true){
  dustCtx.clearRect(0, 0, dustW, dustH);
  if(advance) dustTime += 1;

  drawPlayStationRibbon(dustTime);

  const palette = getThemePalette();
  dustCtx.save();
  dustCtx.globalCompositeOperation = 'lighter';

  for(let i = 0; i < particles.length; i++){
    const p = particles[i];
    if(advance){
      p.y += p.vy;
      p.x += p.vx + Math.sin(dustTime * p.driftFreq + p.phase) * p.driftAmp;

      if(p.y < -p.r * 4){
        particles[i] = createParticle(false);
        continue;
      }
      if(p.x < -p.r * 4) p.x = dustW + p.r * 3;
      else if(p.x > dustW + p.r * 4) p.x = -p.r * 3;
    }

    const twinkle = 0.58 + 0.42 * Math.sin(dustTime * p.twinkleSpeed + p.twinklePhase);
    const alpha = p.baseAlpha * twinkle;
    const [rCol, gCol, bCol] = palette[p.colorIdx % palette.length];

    if(p.kind === 'bokeh'){
      const g = dustCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.2);
      g.addColorStop(0, `rgba(${rCol},${gCol},${bCol},${alpha})`);
      g.addColorStop(0.45, `rgba(${rCol},${gCol},${bCol},${alpha * 0.42})`);
      g.addColorStop(1, `rgba(${rCol},${gCol},${bCol},0)`);
      dustCtx.fillStyle = g;
      dustCtx.beginPath();
      dustCtx.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2);
      dustCtx.fill();
    } else if(p.kind === 'spark'){
      const glowR = p.r * 3.6;
      const g = dustCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
      g.addColorStop(0, `rgba(255,255,255,${Math.min(1, alpha * 1.1)})`);
      g.addColorStop(0.28, `rgba(${rCol},${gCol},${bCol},${alpha * 0.68})`);
      g.addColorStop(1, `rgba(${rCol},${gCol},${bCol},0)`);
      dustCtx.fillStyle = g;
      dustCtx.beginPath();
      dustCtx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
      dustCtx.fill();
    } else {
      dustCtx.fillStyle = `rgba(${rCol},${gCol},${bCol},${alpha})`;
      dustCtx.beginPath();
      dustCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      dustCtx.fill();
    }
  }
  dustCtx.restore();
}

function dustLoop(){
  if(!state.bgAnim || document.hidden){
    dustRaf = null;
    return;
  }
  renderDustFrame(true);
  dustRaf = requestAnimationFrame(dustLoop);
}

const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function syncDustAnimation(){
  if(state.bgAnim && !document.hidden && !prefersReducedMotion){
    if(!dustRaf) dustRaf = requestAnimationFrame(dustLoop);
  } else {
    if(dustRaf){
      cancelAnimationFrame(dustRaf);
      dustRaf = null;
    }
    renderDustFrame(false);
  }
}

window.addEventListener('resize', () => {
  resizeDust();
  if(!state.bgAnim) renderDustFrame(false);
});
document.addEventListener('visibilitychange', syncDustAnimation);

/* ============== ELEMENTOS ============== */
const greetingBar = document.getElementById('greetingBar');
const clockTime = document.getElementById('clockTime');
const greetingText = document.getElementById('greetingText');

const countryBtn = document.getElementById('countryBtn');
const countryMenu = document.getElementById('countryMenu');
const countryList = document.getElementById('countryList');
const countryFilter = document.getElementById('countryFilter');
const activeFlag = document.getElementById('activeFlag');
const activeCode = document.getElementById('activeCode');

const searchForm = document.getElementById('searchForm');
const queryInput = document.getElementById('query');
const searchModeIcon = document.getElementById('searchModeIcon');
const bangPill = document.getElementById('bangPill');
const engineSelect = document.getElementById('engine');
const defaultEngineSelect = document.getElementById('defaultEngineSelect');
const suggestionsBox = document.getElementById('suggestions');

const drawerBackdrop = document.getElementById('drawerBackdrop');
const settingsBtn = document.getElementById('settingsBtn');
const settingsDrawer = document.getElementById('settingsDrawer');
const closeSettings = document.getElementById('closeSettings');
const notesBtn = document.getElementById('notesBtn');
const notesDrawer = document.getElementById('notesDrawer');
const closeNotes = document.getElementById('closeNotes');
const notesArea = document.getElementById('notesArea');
const notesStatus = document.getElementById('notesStatus');
const clearNotesBtn = document.getElementById('clearNotesBtn');
const customBangForm = document.getElementById('customBangForm');
const cbKeyInput = document.getElementById('cbKeyInput');
const cbNameInput = document.getElementById('cbNameInput');
const cbUrlInput = document.getElementById('cbUrlInput');
const customBangList = document.getElementById('customBangList');
const historyBtn = document.getElementById('historyBtn');
const historyDrawer = document.getElementById('historyDrawer');
const closeHistory = document.getElementById('closeHistory');
const historySearch = document.getElementById('historySearch');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

const userNameInput = document.getElementById('userNameInput');
const optShowGreeting = document.getElementById('optShowGreeting');
const optShowDials = document.getElementById('optShowDials');
const optSuggestions = document.getElementById('optSuggestions');
const optBgAnim = document.getElementById('optBgAnim');
const optIntroAnim = document.getElementById('optIntroAnim');
const replayIntroBtn = document.getElementById('replayIntroBtn');
const introSplash = document.getElementById('introSplash');
const optHttps = document.getElementById('optHttps');
const optCleanUrl = document.getElementById('optCleanUrl');
const optNoRef = document.getElementById('optNoRef');
const optNewTab = document.getElementById('optNewTab');
const optSaveHistory = document.getElementById('optSaveHistory');

const statTrackers = document.getElementById('statTrackers');
const statHttps = document.getElementById('statHttps');
const statSearches = document.getElementById('statSearches');
const statusSummary = document.getElementById('statusSummary');
const installAppBtn = document.getElementById('installAppBtn');
const voiceBtn = document.getElementById('voiceBtn');
const bnavHome = document.getElementById('bnavHome');
const bnavNotes = document.getElementById('bnavNotes');
const bnavHistory = document.getElementById('bnavHistory');
const bnavSettings = document.getElementById('bnavSettings');

const dialSection = document.getElementById('dialSection');
const dialGrid = document.getElementById('dialGrid');
const dialModal = document.getElementById('dialModal');
const dialForm = document.getElementById('dialForm');
const dialNameInput = document.getElementById('dialNameInput');
const dialUrlInput = document.getElementById('dialUrlInput');
const cancelDial = document.getElementById('cancelDial');

const exportBtn = document.getElementById('exportBtn');
const importBtn = document.getElementById('importBtn');
const importFile = document.getElementById('importFile');
const wipeBtn = document.getElementById('wipeBtn');
const toastEl = document.getElementById('toast');

const SEARCH_ICON_SVG = '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
const LOCK_ICON_SVG = '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 1 1 8 0v4"/></svg>';

/* ============== TOAST ============== */
let toastTimer;
function showToast(msg){
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

/* ============== SAUDAÇÃO COM HORA ============== */
function updateGreeting(){
  const now = new Date();
  const h = now.getHours();
  clockTime.textContent = now.toLocaleTimeString('pt-BR', { hour:'2-digit', minute:'2-digit' });
  let greet = 'Boa noite';
  if(h >= 5 && h < 12) greet = 'Bom dia';
  else if(h >= 12 && h < 18) greet = 'Boa tarde';
  const name = (state.userName || '').trim();
  greetingText.textContent = name ? `${greet}, ${name}` : greet;
}
updateGreeting();
setInterval(updateGreeting, 15000);

/* ============== TEMA ============== */
function applyTheme(themeKey){
  const valid = THEME_CONFIG[themeKey] ? themeKey : 'gold';
  document.documentElement.setAttribute('data-theme', valid);
  document.getElementById('metaThemeColor').setAttribute('content', THEME_CONFIG[valid].themeColor);
  document.querySelectorAll('.theme-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.themeChoice === valid);
  });
  renderDustFrame(false);
}

document.querySelectorAll('.theme-option').forEach(btn => {
  btn.addEventListener('click', () => {
    const t = btn.dataset.themeChoice;
    if(!THEME_CONFIG[t]) return;
    state.theme = t;
    saveState();
    applyTheme(t);
    syncUI();
    showToast(`Tema ${THEME_CONFIG[t].name} ativado`);
  });
});

/* ============== PAÍSES (BOLINHA) ============== */
function getActiveCountry(){
  return COUNTRIES.find(c => c.code === state.country) || COUNTRIES[0];
}

function renderCountryButton(){
  const c = getActiveCountry();
  activeFlag.innerHTML = c.svg;
  activeCode.textContent = c.code;
  countryBtn.title = `País das informações: ${c.name} (${c.code})`;
}

function renderCountryList(filterText = ''){
  const q = filterText.trim().toLowerCase();
  countryList.replaceChildren();
  const filtered = COUNTRIES.filter(c =>
    c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
  );
  if(!filtered.length){
    const empty = document.createElement('div');
    empty.style.cssText = 'padding:14px;text-align:center;font-size:12px;color:var(--muted)';
    empty.textContent = 'Nenhum país encontrado';
    countryList.appendChild(empty);
    return;
  }
  filtered.forEach(c => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'country-item' + (c.code === state.country ? ' active' : '');
    btn.setAttribute('role', 'option');
    btn.setAttribute('aria-selected', String(c.code === state.country));

    const flagSpan = document.createElement('span');
    flagSpan.className = 'mini-flag';
    flagSpan.innerHTML = c.svg;

    const nameSpan = document.createElement('span');
    nameSpan.className = 'c-name';
    nameSpan.textContent = c.name;

    const codeSpan = document.createElement('span');
    codeSpan.className = 'c-code';
    codeSpan.textContent = c.code;

    btn.append(flagSpan, nameSpan, codeSpan);
    btn.addEventListener('click', () => {
      state.country = c.code;
      saveState();
      renderCountryButton();
      syncUI();
      closeCountryMenu();
      showToast(`Região: ${c.name} (${c.code})`);
      queryInput.focus();
    });
    countryList.appendChild(btn);
  });
}

function openCountryMenu(){
  closeDrawers();
  closeSuggestions();
  renderCountryList(countryFilter.value = '');
  countryMenu.classList.add('open');
  countryBtn.setAttribute('aria-expanded', 'true');
  setTimeout(() => countryFilter.focus(), 20);
}
function closeCountryMenu(){
  countryMenu.classList.remove('open');
  countryBtn.setAttribute('aria-expanded', 'false');
}

countryBtn.addEventListener('click', e => {
  e.stopPropagation();
  if(countryMenu.classList.contains('open')) closeCountryMenu();
  else openCountryMenu();
});
countryFilter.addEventListener('input', () => renderCountryList(countryFilter.value));

/* ============== GAVETAS ============== */
function closeDrawers(){
  settingsDrawer.classList.remove('open');
  historyDrawer.classList.remove('open');
  notesDrawer.classList.remove('open');
  drawerBackdrop.classList.remove('open');
  settingsBtn.setAttribute('aria-expanded', 'false');
  historyBtn.setAttribute('aria-expanded', 'false');
  notesBtn.setAttribute('aria-expanded', 'false');
  if(typeof setBottomNavActive === 'function') setBottomNavActive(bnavHome);
}

function openNotes(){
  closeCountryMenu();
  closeSuggestions();
  closeDrawers();
  notesArea.value = state.notes || '';
  notesDrawer.classList.add('open');
  drawerBackdrop.classList.add('open');
  notesBtn.setAttribute('aria-expanded', 'true');
  setTimeout(() => notesArea.focus(), 60);
}

function openSettings(){
  closeCountryMenu();
  closeSuggestions();
  closeDrawers();
  syncUI();
  settingsDrawer.classList.add('open');
  drawerBackdrop.classList.add('open');
  settingsBtn.setAttribute('aria-expanded', 'true');
}

function openHistory(){
  closeCountryMenu();
  closeSuggestions();
  closeDrawers();
  historySearch.value = '';
  renderHistory();
  historyDrawer.classList.add('open');
  drawerBackdrop.classList.add('open');
  historyBtn.setAttribute('aria-expanded', 'true');
}

settingsBtn.addEventListener('click', e => {
  e.stopPropagation();
  if(settingsDrawer.classList.contains('open')) closeDrawers();
  else openSettings();
});
historyBtn.addEventListener('click', e => {
  e.stopPropagation();
  if(historyDrawer.classList.contains('open')) closeDrawers();
  else openHistory();
});
closeSettings.addEventListener('click', closeDrawers);
closeHistory.addEventListener('click', closeDrawers);
notesBtn.addEventListener('click', e => {
  e.stopPropagation();
  if(notesDrawer.classList.contains('open')) closeDrawers();
  else openNotes();
});
closeNotes.addEventListener('click', closeDrawers);
notesArea.addEventListener('input', () => {
  state.notes = notesArea.value;
  saveState();
  notesStatus.textContent = 'Salvo agora';
});
clearNotesBtn.addEventListener('click', () => {
  state.notes = '';
  notesArea.value = '';
  saveState();
  notesStatus.textContent = 'Notas limpas';
});
drawerBackdrop.addEventListener('click', closeDrawers);

/* Abas das Configurações */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
});

/* ============== SINCRONIZAÇÃO DE ESTADO ============== */
function syncUI(){
  applyTheme(state.theme);

  userNameInput.value = state.userName || '';
  optShowGreeting.checked = state.showGreeting;
  optShowDials.checked = state.showDials;
  optSuggestions.checked = state.showSuggestions;
  optBgAnim.checked = state.bgAnim;
  optIntroAnim.checked = state.introAnim;
  optHttps.checked = state.httpsOnly;
  optCleanUrl.checked = state.cleanUrl;
  optNoRef.checked = state.noRef;
  optNewTab.checked = state.newTab;
  optSaveHistory.checked = state.saveHistory;

  engineSelect.value = state.engine;
  defaultEngineSelect.value = state.engine;

  greetingBar.classList.toggle('hidden', !state.showGreeting);
  updateGreeting();

  dialSection.classList.toggle('hidden', !state.showDials);
  document.body.classList.toggle('no-bg-anim', !state.bgAnim);
  syncDustAnimation();

  const shieldActive = state.httpsOnly || state.cleanUrl || state.noRef;
  settingsBtn.classList.toggle('shield-off', !shieldActive);

  statTrackers.textContent = state.stats.trackers.toLocaleString('pt-BR');
  statHttps.textContent = state.stats.https.toLocaleString('pt-BR');
  statSearches.textContent = state.stats.searches.toLocaleString('pt-BR');

  const c = getActiveCountry();
  const activeModes = [];
  if(state.httpsOnly) activeModes.push('HTTPS-Only');
  if(state.cleanUrl) activeModes.push('Anti-Rastreio');
  if(state.noRef) activeModes.push('Zero Referrer');

  statusSummary.textContent = '';
  const lines = [
    ['Tema: ', (THEME_CONFIG[state.theme] || THEME_CONFIG.gold).name],
    ['Região ativa: ', `${c.name} (${c.code})`],
    ['Blindagem: ', activeModes.length ? activeModes.join(' · ') : 'Desativada'],
    ['Armazenamento: ', '100% local neste aparelho']
  ];
  lines.forEach(([label, val], i) => {
    const strong = document.createElement('strong');
    strong.textContent = label;
    statusSummary.appendChild(strong);
    statusSummary.appendChild(document.createTextNode(val));
    if(i < lines.length - 1) statusSummary.appendChild(document.createElement('br'));
  });
}

[
  [optShowGreeting, 'showGreeting'],
  [optShowDials, 'showDials'],
  [optSuggestions, 'showSuggestions'],
  [optBgAnim, 'bgAnim'],
  [optIntroAnim, 'introAnim'],
  [optHttps, 'httpsOnly'],
  [optCleanUrl, 'cleanUrl'],
  [optNoRef, 'noRef'],
  [optNewTab, 'newTab'],
  [optSaveHistory, 'saveHistory']
].forEach(([el, key]) => {
  el.addEventListener('change', () => {
    state[key] = el.checked;
    saveState();
    syncUI();
    if(key === 'showSuggestions' && !state.showSuggestions) closeSuggestions();
  });
});

userNameInput.addEventListener('input', () => {
  state.userName = userNameInput.value;
  saveState();
  updateGreeting();
});

engineSelect.addEventListener('change', () => {
  state.engine = engineSelect.value;
  saveState();
  syncUI();
});
defaultEngineSelect.addEventListener('change', () => {
  state.engine = defaultEngineSelect.value;
  saveState();
  syncUI();
});

/* ============== INSTALAÇÃO PWA & SERVICE WORKER ============== */
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
});

if('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')){
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

installAppBtn.addEventListener('click', async () => {
  if(deferredPrompt){
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    deferredPrompt = null;
    if(outcome === 'accepted') showToast('Solis instalado na tela inicial!');
    return;
  }
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if(isIOS){
    showToast('No Safari: toque em Compartilhar → Adicionar à Tela de Início');
  } else {
    showToast('No Chrome: toque no menu ⋮ → Instalar aplicativo');
  }
});

/* ============== CHIPS DE MODO RÁPIDO (MOBILE) ============== */
let activeSearchMode = 'web';
const MODE_TO_BANG = { img:'!img', yt:'!yt', news:'!news', maps:'!maps', tr:'!tr' };

document.querySelectorAll('.mode-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.mode-chip').forEach(c => {
      c.classList.remove('active');
      c.setAttribute('aria-selected', 'false');
    });
    chip.classList.add('active');
    chip.setAttribute('aria-selected', 'true');
    activeSearchMode = chip.dataset.mode || 'web';

    const placeholders = {
      web: 'Pesquise, digite um site ou use !yt !maps !img...',
      img: 'Pesquisar imagens...',
      yt: 'Pesquisar vídeos no YouTube...',
      news: 'Pesquisar notícias...',
      maps: 'Pesquisar lugares no mapa...',
      tr: 'Digite o texto para traduzir...'
    };
    queryInput.placeholder = placeholders[activeSearchMode] || placeholders.web;
    if(queryInput.value.trim()){
      executeQuery(queryInput.value);
    } else {
      queryInput.focus();
    }
  });
});

/* ============== BUSCA POR VOZ (ESTILO APP DO GOOGLE) ============== */
const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isListening = false;

if(!SpeechRecognitionAPI){
  voiceBtn.classList.add('is-hidden');
} else {
  voiceBtn.addEventListener('click', () => {
    if(isListening && recognition){
      recognition.stop();
      return;
    }
    try{
      recognition = new SpeechRecognitionAPI();
      recognition.lang = getActiveCountry().lang || 'pt-BR';
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        isListening = true;
        voiceBtn.classList.add('listening');
        showToast('Ouvindo... fale sua busca');
      };
      recognition.onresult = (event) => {
        let transcript = '';
        for(let i = event.resultIndex; i < event.results.length; i++){
          transcript += event.results[i][0].transcript;
        }
        queryInput.value = transcript;
        handleQueryInput();
        if(event.results[event.results.length - 1].isFinal && transcript.trim()){
          executeQuery(transcript.trim());
        }
      };
      recognition.onerror = () => {
        showToast('Não foi possível acessar o microfone');
      };
      recognition.onend = () => {
        isListening = false;
        voiceBtn.classList.remove('listening');
      };
      recognition.start();
    }catch{
      showToast('Busca por voz indisponível neste navegador');
    }
  });
}

/* ============== BARRA INFERIOR MOBILE ============== */
function setBottomNavActive(activeBtn){
  [bnavHome, bnavNotes, bnavHistory, bnavSettings].forEach(b => {
    b.classList.toggle('active', b === activeBtn);
  });
}
bnavHome.addEventListener('click', () => {
  closeDrawers();
  closeCountryMenu();
  setBottomNavActive(bnavHome);
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
bnavNotes.addEventListener('click', () => {
  if(notesDrawer.classList.contains('open')){ closeDrawers(); setBottomNavActive(bnavHome); }
  else { openNotes(); setBottomNavActive(bnavNotes); }
});
bnavHistory.addEventListener('click', () => {
  if(historyDrawer.classList.contains('open')){ closeDrawers(); setBottomNavActive(bnavHome); }
  else { openHistory(); setBottomNavActive(bnavHistory); }
});
bnavSettings.addEventListener('click', () => {
  if(settingsDrawer.classList.contains('open')){ closeDrawers(); setBottomNavActive(bnavHome); }
  else { openSettings(); setBottomNavActive(bnavSettings); }
});

/* ============== NAVEGAÇÃO, BANGS, URL DIRETA E BUSCADORES ============== */
function looksLikeUrl(input){
  if(!input || /\s/.test(input)) return false;
  if(/^https?:\/\//i.test(input)) return true;
  if(/^localhost(:\d+)?(\/.*)?$/i.test(input)) return true;
  if(/^(\d{1,3}\.){3}\d{1,3}(:\d+)?(\/.*)?$/.test(input)) return true;
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+([/?#].*)?$/i.test(input) && /\.[a-z]{2,}(?:[/:?#]|$)/i.test(input);
}

function getAllBangs(){
  const merged = { ...BANGS };
  (state.customBangs || []).forEach(cb => {
    if(cb && cb.key && cb.url){
      merged[cb.key.toLowerCase()] = {
        name: cb.name || cb.key,
        url: (q) => {
          if(cb.url.includes('{q}')) return cb.url.replaceAll('{q}', encodeURIComponent(q));
          return q ? cb.url + encodeURIComponent(q) : cb.url;
        }
      };
    }
  });
  return merged;
}

function parseBang(input){
  const m = input.trim().match(/^(![a-z0-9_-]+)(?:\s+(.*))?$/i);
  if(!m) return null;
  const key = m[1].toLowerCase();
  const all = getAllBangs();
  if(!all[key]) return null;
  return { key, bang: all[key], query: (m[2] || '').trim() };
}

function sanitizeAndSecureUrl(rawUrl){
  let normalized = rawUrl.trim();
  if(/^(javascript|data|vbscript|file):/i.test(normalized)) return null;

  let upgraded = false;
  let stripped = 0;

  if(!/^https?:\/\//i.test(normalized)){
    normalized = (state.httpsOnly ? 'https://' : 'http://') + normalized;
    if(state.httpsOnly) upgraded = true;
  } else if(state.httpsOnly && /^http:\/\//i.test(normalized) && !/^http:\/\/(localhost|127\.0\.0\.1)/i.test(normalized)){
    normalized = normalized.replace(/^http:\/\//i, 'https://');
    upgraded = true;
  }

  try{
    const u = new URL(normalized);
    if(u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    if(state.cleanUrl){
      for(const key of [...u.searchParams.keys()]){
        if(TRACKING_PARAMS.has(key.toLowerCase()) || key.toLowerCase().startsWith('utm_')){
          u.searchParams.delete(key);
          stripped++;
        }
      }
    }
    normalized = u.toString();
  }catch{
    return null;
  }

  if(upgraded) state.stats.https++;
  if(stripped > 0) state.stats.trackers += stripped;
  if(upgraded || stripped > 0){
    saveState();
    syncUI();
  }
  return { url: normalized, upgraded, stripped };
}

function buildSearchUrl(query, engine, country){
  const q = encodeURIComponent(query);
  const ccLower = country.code === 'GL' ? '' : country.code.toLowerCase();
  const ccUpper = country.code === 'GL' ? '' : country.code.toUpperCase();

  switch(engine){
    case 'brave':
      return `https://search.brave.com/search?q=${q}&country=${encodeURIComponent(country.brave)}`;
    case 'ddg':
      return `https://duckduckgo.com/?q=${q}&kl=${encodeURIComponent(country.ddg)}&kp=-1`;
    case 'startpage':
      return `https://www.startpage.com/sp/search?query=${q}` + (country.lang ? `&language=${encodeURIComponent(country.lang.split('-')[0])}` : '');
    case 'ecosia':
      return `https://www.ecosia.org/search?q=${q}`;
    case 'yahoo':
      return country.yahoo && country.yahoo !== 'us'
        ? `https://${country.yahoo}.search.yahoo.com/search?p=${q}`
        : `https://search.yahoo.com/search?p=${q}`;
    case 'youtube':
      return `https://www.youtube.com/results?search_query=${q}` + (ccUpper ? `&gl=${ccUpper}` : '');
    case 'qwant':
      return `https://www.qwant.com/?q=${q}&locale=${encodeURIComponent(country.qwant)}`;
    case 'google':
      return `https://www.google.com/search?q=${q}&pws=0` + (ccLower ? `&gl=${ccLower}&hl=${encodeURIComponent(country.lang)}` : '');
    case 'bing':
      return `https://www.bing.com/search?q=${q}` + (ccUpper ? `&cc=${ccUpper}&setlang=${encodeURIComponent(country.lang)}` : '');
    default:
      return `https://search.brave.com/search?q=${q}&country=${encodeURIComponent(country.brave)}`;
  }
}

function recordHistory(label, url, type){
  if(!state.saveHistory) return;
  state.history = state.history.filter(item => !(item.label === label && item.type === type));
  state.history.unshift({
    label,
    url,
    type,
    time: new Date().toLocaleDateString('pt-BR', { day:'2-digit', month:'2-digit' }) + ' · ' + new Date().toLocaleTimeString('pt-BR', { hour:'2-digit', minute:'2-digit' })
  });
  state.history = state.history.slice(0, 60);
  saveState();
}

function openSecurely(url){
  const a = document.createElement('a');
  a.href = url;
  a.rel = state.noRef ? 'noopener noreferrer' : 'noopener';
  if(state.newTab) a.target = '_blank';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function executeQuery(rawInput){
  const raw = rawInput.trim();
  if(!raw){ queryInput.focus(); return; }
  closeSuggestions();

  /* 1. Atalho de rótulo (!yt, !maps, !img, etc.) */
  const bangMatch = parseBang(raw);
  if(bangMatch){
    const country = getActiveCountry();
    const targetUrl = bangMatch.bang.url(bangMatch.query, country);
    state.stats.searches++;
    recordHistory(raw, targetUrl, `${bangMatch.bang.name} · ${country.code}`);
    saveState();
    syncUI();
    openSecurely(targetUrl);
    return;
  }

  /* 2. Endereço direto (youtube.com, etc.) */
  if(looksLikeUrl(raw)){
    const res = sanitizeAndSecureUrl(raw);
    if(res){
      recordHistory(raw, res.url, 'Site direto');
      openSecurely(res.url);
      return;
    }
  }

  /* 3. Se um chip de categoria (Imagens, Vídeos, Notícias, Mapas, Tradutor) estiver ativo */
  if(activeSearchMode !== 'web' && MODE_TO_BANG[activeSearchMode]){
    const chipBang = BANGS[MODE_TO_BANG[activeSearchMode]];
    if(chipBang){
      const country = getActiveCountry();
      const targetUrl = chipBang.url(raw, country);
      state.stats.searches++;
      recordHistory(raw, targetUrl, `${chipBang.name} · ${country.code}`);
      saveState();
      syncUI();
      openSecurely(targetUrl);
      return;
    }
  }

  /* 4. Pesquisa no mecanismo selecionado */
  const country = getActiveCountry();
  const url = buildSearchUrl(raw, state.engine, country);
  state.stats.searches++;
  recordHistory(raw, url, `${state.engine.toUpperCase()} · ${country.code}`);
  saveState();
  syncUI();
  openSecurely(url);
}

searchForm.addEventListener('submit', e => {
  e.preventDefault();
  executeQuery(queryInput.value);
});

/* ============== SUGESTÕES AO DIGITAR ============== */
let currentSuggestions = [];
let selectedSugIndex = -1;

function closeSuggestions(){
  suggestionsBox.classList.remove('open');
  currentSuggestions = [];
  selectedSugIndex = -1;
}

function buildSuggestions(raw){
  const q = raw.trim();
  if(!q || !state.showSuggestions) return [];
  const lower = q.toLowerCase();
  const list = [];
  const seen = new Set();

  const pushUnique = (item) => {
    const id = item.badge + '|' + item.text.toLowerCase();
    if(seen.has(id)) return;
    seen.add(id);
    list.push(item);
  };

  /* Se começar com !, sugere os atalhos de rótulo (!bangs) */
  if(lower.startsWith('!')){
    const parsed = parseBang(q);
    if(parsed && parsed.query){
      pushUnique({
        badge: parsed.key,
        badgeClass: 'bang',
        text: `Buscar "${parsed.query}" em ${parsed.bang.name}`,
        sub: 'Enter para ir',
        action: () => executeQuery(q)
      });
    } else {
      Object.entries(getAllBangs()).forEach(([key, info]) => {
        if(key.startsWith(lower)){
          pushUnique({
            badge: key,
            badgeClass: 'bang',
            text: `${key} — Pesquisar em ${info.name}`,
            sub: 'Atalho de rótulo',
            action: () => {
              queryInput.value = key + ' ';
              queryInput.focus();
              handleQueryInput();
            }
          });
        }
      });
    }
  }

  /* Se parecer URL direta */
  if(looksLikeUrl(q)){
    pushUnique({
      badge: 'Site',
      badgeClass: 'url',
      text: `Abrir ${q} diretamente`,
      sub: state.httpsOnly ? 'HTTPS seguro' : 'Endereço direto',
      action: () => executeQuery(q)
    });
  }

  /* Correspondências nos atalhos salvos */
  state.dials.forEach(d => {
    if(d.name.toLowerCase().includes(lower) || d.url.toLowerCase().includes(lower)){
      pushUnique({
        badge: 'Atalho',
        badgeClass: 'url',
        text: d.name,
        sub: d.url.replace(/^https?:\/\//, ''),
        action: () => {
          const res = sanitizeAndSecureUrl(d.url);
          if(res){
            recordHistory(d.name, res.url, 'Atalho');
            openSecurely(res.url);
          }
        }
      });
    }
  });

  /* Correspondências no histórico local */
  state.history.forEach(h => {
    if(h.label.toLowerCase().includes(lower)){
      pushUnique({
        badge: 'Recente',
        badgeClass: '',
        text: h.label,
        sub: h.type,
        action: () => {
          queryInput.value = h.label;
          executeQuery(h.label);
        }
      });
    }
  });

  /* Ideias locais de busca */
  if(!lower.startsWith('!')){
    LOCAL_IDEAS.forEach(idea => {
      if(idea.toLowerCase().includes(lower) && idea.toLowerCase() !== lower){
        pushUnique({
          badge: looksLikeUrl(idea) ? 'Site' : 'Ideia',
          badgeClass: looksLikeUrl(idea) ? 'url' : '',
          text: idea,
          sub: looksLikeUrl(idea) ? 'Abrir direto' : 'Sugestão local',
          action: () => {
            queryInput.value = idea;
            executeQuery(idea);
          }
        });
      }
    });

    /* Ideias rápidas com bangs para o termo digitado */
    if(!looksLikeUrl(q) && q.length >= 2){
      pushUnique({
        badge: '!yt',
        badgeClass: 'bang',
        text: `${q}`,
        sub: 'Buscar no YouTube',
        action: () => executeQuery(`!yt ${q}`)
      });
      pushUnique({
        badge: '!img',
        badgeClass: 'bang',
        text: `${q}`,
        sub: 'Buscar Imagens',
        action: () => executeQuery(`!img ${q}`)
      });
      pushUnique({
        badge: '!maps',
        badgeClass: 'bang',
        text: `${q}`,
        sub: 'Ver no Mapa',
        action: () => executeQuery(`!maps ${q}`)
      });
    }
  }

  return list.slice(0, 7);
}

function renderSuggestions(){
  suggestionsBox.replaceChildren();
  if(!currentSuggestions.length){
    suggestionsBox.classList.remove('open');
    return;
  }
  currentSuggestions.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sug-item' + (idx === selectedSugIndex ? ' selected' : '');
    btn.setAttribute('role', 'option');

    const badge = document.createElement('span');
    badge.className = 'sug-badge' + (item.badgeClass ? ' ' + item.badgeClass : '');
    badge.textContent = item.badge;

    const text = document.createElement('span');
    text.className = 'sug-text';
    text.textContent = item.text;

    const sub = document.createElement('span');
    sub.className = 'sug-sub';
    sub.textContent = item.sub || '';

    btn.append(badge, text, sub);
    btn.addEventListener('mousedown', e => {
      e.preventDefault();
      item.action();
    });
    suggestionsBox.appendChild(btn);
  });
  suggestionsBox.classList.add('open');
}

function handleQueryInput(){
  const raw = queryInput.value.trim();
  const bang = parseBang(raw);
  const isUrl = !bang && looksLikeUrl(raw);

  searchModeIcon.innerHTML = isUrl ? LOCK_ICON_SVG : SEARCH_ICON_SVG;
  searchModeIcon.classList.toggle('url-mode', isUrl);

  if(bang){
    bangPill.textContent = bang.bang.name;
    bangPill.classList.add('show');
  } else {
    bangPill.classList.remove('show');
  }

  currentSuggestions = buildSuggestions(queryInput.value);
  selectedSugIndex = -1;
  renderSuggestions();
}

queryInput.addEventListener('input', handleQueryInput);
queryInput.addEventListener('focus', () => {
  if(queryInput.value.trim()) handleQueryInput();
});
queryInput.addEventListener('keydown', e => {
  if(!suggestionsBox.classList.contains('open') || !currentSuggestions.length) return;
  if(e.key === 'ArrowDown'){
    e.preventDefault();
    selectedSugIndex = (selectedSugIndex + 1) % currentSuggestions.length;
    renderSuggestions();
  } else if(e.key === 'ArrowUp'){
    e.preventDefault();
    selectedSugIndex = (selectedSugIndex - 1 + currentSuggestions.length) % currentSuggestions.length;
    renderSuggestions();
  } else if(e.key === 'Tab'){
    e.preventDefault();
    const target = currentSuggestions[selectedSugIndex >= 0 ? selectedSugIndex : 0];
    if(target){
      if(target.badge && target.badge.startsWith('!')){
        queryInput.value = target.badge + ' ';
        handleQueryInput();
      } else {
        queryInput.value = target.text;
        handleQueryInput();
      }
    }
  } else if(e.key === 'Enter' && selectedSugIndex >= 0){
    e.preventDefault();
    currentSuggestions[selectedSugIndex].action();
  }
});

/* ============== ATALHOS RÁPIDOS ============== */
function renderDials(){
  dialGrid.replaceChildren();

  state.dials.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'dial-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'link');
    card.title = item.url;

    const icon = document.createElement('div');
    icon.className = 'dial-icon';
    icon.textContent = (item.name || '?').trim().charAt(0).toUpperCase();

    const name = document.createElement('div');
    name.className = 'dial-name';
    name.textContent = item.name;

    const edit = document.createElement('button');
    edit.className = 'dial-edit';
    edit.type = 'button';
    edit.title = 'Editar atalho';
    edit.setAttribute('aria-label', 'Editar ' + item.name);
    edit.textContent = '✎';

    const del = document.createElement('button');
    del.className = 'dial-del';
    del.type = 'button';
    del.title = 'Remover atalho';
    del.setAttribute('aria-label', 'Remover ' + item.name);
    del.textContent = '×';

    card.append(icon, name, edit, del);

    const go = () => {
      const res = sanitizeAndSecureUrl(item.url);
      if(res){
        recordHistory(item.name, res.url, 'Atalho');
        openSecurely(res.url);
      }
    };
    card.addEventListener('click', e => {
      if(e.target.closest('.dial-del') || e.target.closest('.dial-edit')) return;
      go();
    });
    edit.addEventListener('click', e => {
      e.stopPropagation();
      editingDialIndex = idx;
      document.getElementById('dialModalTitle').textContent = 'Editar atalho';
      dialNameInput.value = item.name;
      dialUrlInput.value = item.url;
      dialModal.classList.add('open');
      setTimeout(() => dialNameInput.focus(), 20);
    });
    card.addEventListener('keydown', e => {
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); go(); }
    });
    del.addEventListener('click', e => {
      e.stopPropagation();
      state.dials.splice(idx, 1);
      saveState();
      renderDials();
    });

    dialGrid.appendChild(card);
  });

  const addCard = document.createElement('button');
  addCard.type = 'button';
  addCard.className = 'dial-card add-card';
  addCard.title = 'Adicionar atalho';
  const addIcon = document.createElement('div');
  addIcon.className = 'dial-icon';
  addIcon.textContent = '+';
  const addName = document.createElement('div');
  addName.className = 'dial-name';
  addName.textContent = 'Adicionar';
  addCard.append(addIcon, addName);
  addCard.addEventListener('click', () => {
    editingDialIndex = -1;
    document.getElementById('dialModalTitle').textContent = 'Novo atalho';
    dialNameInput.value = '';
    dialUrlInput.value = '';
    dialModal.classList.add('open');
    setTimeout(() => dialNameInput.focus(), 20);
  });
  dialGrid.appendChild(addCard);
}

cancelDial.addEventListener('click', () => dialModal.classList.remove('open'));
dialModal.addEventListener('click', e => {
  if(e.target === dialModal) dialModal.classList.remove('open');
});
let editingDialIndex = -1;
dialForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = dialNameInput.value.trim();
  const rawUrl = dialUrlInput.value.trim();
  if(!name || !rawUrl) return;
  const res = sanitizeAndSecureUrl(rawUrl);
  if(!res){ showToast('Endereço inválido ou inseguro'); return; }
  if(editingDialIndex >= 0 && editingDialIndex < state.dials.length){
    state.dials[editingDialIndex] = { name, url: res.url };
    showToast(`Atalho "${name}" atualizado`);
  } else {
    state.dials.push({ name, url: res.url });
    showToast(`Atalho "${name}" salvo`);
  }
  editingDialIndex = -1;
  saveState();
  renderDials();
  dialModal.classList.remove('open');
});

/* ============== HISTÓRICO LOCAL ============== */
function renderHistory(filter = ''){
  const q = filter.trim().toLowerCase();
  historyList.replaceChildren();

  const filtered = state.history
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => !q || item.label.toLowerCase().includes(q) || item.type.toLowerCase().includes(q));

  if(!state.history.length){
    clearHistoryBtn.classList.add('is-hidden');
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = state.saveHistory
      ? 'Nenhuma busca salva ainda neste aparelho.'
      : 'Modo fantasma ativo: o histórico local está desativado em Configurações → Blindagem.';
    historyList.appendChild(empty);
    return;
  }

  clearHistoryBtn.classList.remove('is-hidden');
  if(!filtered.length){
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = 'Nenhum item encontrado para esse filtro.';
    historyList.appendChild(empty);
    return;
  }

  filtered.forEach(({ item, idx }) => {
    const row = document.createElement('div');
    row.className = 'history-row';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'history-item';

    const main = document.createElement('div');
    main.className = 'h-main';

    const title = document.createElement('div');
    title.className = 'h-title';
    title.textContent = item.label;

    const meta = document.createElement('div');
    meta.className = 'h-meta';
    meta.textContent = `${item.type} · ${item.time}`;

    main.append(title, meta);
    btn.appendChild(main);
    btn.addEventListener('click', () => {
      const res = sanitizeAndSecureUrl(item.url);
      if(res) openSecurely(res.url);
    });

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'history-del';
    del.title = 'Remover item';
    del.setAttribute('aria-label', 'Remover do histórico');
    del.textContent = '×';
    del.addEventListener('click', () => {
      state.history.splice(idx, 1);
      saveState();
      renderHistory(historySearch.value);
    });

    row.append(btn, del);
    historyList.appendChild(row);
  });
}

historySearch.addEventListener('input', () => renderHistory(historySearch.value));

clearHistoryBtn.addEventListener('click', () => {
  state.history = [];
  saveState();
  renderHistory();
  showToast('Histórico local limpo');
});

/* ============== BACKUP E LIMPEZA ============== */
exportBtn.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'solis-backup.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Backup exportado');
});

importBtn.addEventListener('click', () => importFile.click());
importFile.addEventListener('change', e => {
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try{
      const parsed = JSON.parse(String(reader.result));
      state = {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        theme: THEME_CONFIG[parsed.theme] ? parsed.theme : 'gold',
        stats: { ...DEFAULT_STATE.stats, ...(parsed.stats || {}) },
        dials: Array.isArray(parsed.dials) ? parsed.dials.filter(d => d && typeof d.name === 'string' && typeof d.url === 'string') : structuredClone(DEFAULT_DIALS),
        history: Array.isArray(parsed.history) ? parsed.history.slice(0, 60) : []
      };
      saveState();
      renderCountryButton();
      syncUI();
      renderDials();
      showToast('Backup importado com sucesso');
    }catch{
      showToast('Arquivo de backup inválido');
    }
    importFile.value = '';
  };
  reader.readAsText(file);
});

wipeBtn.addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem('bay_ai_browser_v7');
  state = structuredClone(DEFAULT_STATE);
  renderCountryButton();
  syncUI();
  renderDials();
  closeDrawers();
  showToast('Dados locais apagados');
});

/* ============== EVENTOS GLOBAIS ============== */
document.addEventListener('click', e => {
  if(!e.target.closest('.country-wrap')) closeCountryMenu();
  if(!e.target.closest('.omnibox-wrap')) closeSuggestions();
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){
    closeCountryMenu();
    closeSuggestions();
    closeDrawers();
    dialModal.classList.remove('open');
  }
  if(e.ctrlKey && e.key === ','){
    e.preventDefault();
    if(settingsDrawer.classList.contains('open')) closeDrawers();
    else openSettings();
  }
  if((e.key === '/' || (e.ctrlKey && e.key.toLowerCase() === 'k')) && document.activeElement !== queryInput && !dialModal.classList.contains('open') && !settingsDrawer.classList.contains('open')){
    e.preventDefault();
    queryInput.focus();
    queryInput.select();
  }
});


/* ============== EFEITO DE ENTRADA (SPLASH) ============== */
let introTimer1 = null;
let introTimer2 = null;

function finishIntro(immediate = false){
  clearTimeout(introTimer1);
  clearTimeout(introTimer2);
  if(immediate){
    introSplash.classList.add('done');
    introSplash.classList.remove('leaving');
    document.body.classList.add('intro-ready');
    queryInput.focus();
    return;
  }
  introSplash.classList.add('leaving');
  document.body.classList.add('intro-ready');
  introTimer2 = setTimeout(() => {
    introSplash.classList.add('done');
    introSplash.classList.remove('leaving');
    queryInput.focus();
  }, 560);
}

function playIntro(force = false){
  const alreadyShown = sessionStorage.getItem('solis_intro_shown') === '1';
  if(!force && (!state.introAnim || alreadyShown || prefersReducedMotion)){
    finishIntro(true);
    return;
  }
  sessionStorage.setItem('solis_intro_shown', '1');
  clearTimeout(introTimer1);
  clearTimeout(introTimer2);
  document.body.classList.remove('intro-ready');
  introSplash.classList.remove('done', 'leaving');

  // Reinicia as animações internas caso seja um replay
  const inner = introSplash.querySelector('.intro-inner');
  if(inner){
    const clone = inner.cloneNode(true);
    inner.replaceWith(clone);
  }

  introTimer1 = setTimeout(() => finishIntro(false), 920);
}

introSplash.addEventListener('click', () => finishIntro(false));
replayIntroBtn.addEventListener('click', () => {
  closeDrawers();
  playIntro(true);
});


/* ============== !BANGS PERSONALIZADOS ============== */
function renderCustomBangs(){
  customBangList.replaceChildren();
  (state.customBangs || []).forEach((cb, idx) => {
    const row = document.createElement('div');
    row.className = 'cb-row';
    const code = document.createElement('code');
    code.textContent = cb.key;
    const label = document.createElement('span');
    label.className = 'cb-label';
    label.textContent = cb.name;
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'cb-del';
    del.title = 'Remover !bang';
    del.textContent = '×';
    del.addEventListener('click', () => {
      state.customBangs.splice(idx, 1);
      saveState();
      renderCustomBangs();
    });
    row.append(code, label, del);
    customBangList.appendChild(row);
  });
}

customBangForm.addEventListener('submit', e => {
  e.preventDefault();
  let key = cbKeyInput.value.trim().toLowerCase();
  if(!key.startsWith('!')) key = '!' + key;
  const name = cbNameInput.value.trim();
  let url = cbUrlInput.value.trim();
  if(!/^![a-z0-9_-]+$/.test(key) || !name || !url){
    showToast('Preencha um comando válido (ex: !ml)');
    return;
  }
  if(!/^https?:\/\//i.test(url)) url = 'https://' + url;
  try{ new URL(url.replaceAll('{q}', 'test')); }catch{ showToast('URL inválida'); return; }
  state.customBangs = (state.customBangs || []).filter(b => b.key !== key);
  state.customBangs.push({ key, name, url });
  saveState();
  renderCustomBangs();
  cbKeyInput.value = '';
  cbNameInput.value = '';
  cbUrlInput.value = '';
  showToast(`Atalho ${key} salvo`);
});

/* ============== INIT ============== */
resizeDust();
renderCountryButton();
syncUI();
renderDials();
renderCustomBangs();
playIntro(false);

if(location.hash === '#notes') openNotes();
else if(location.hash === '#voice' && SpeechRecognitionAPI) setTimeout(() => voiceBtn.click(), 650);
