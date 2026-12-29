/* ===================== meridian shu circles ===================== */
const meridians = [
  { code:'P',  name:'Pulmón',         org:'肺', polarity:'yin',  elem:'Metal',  hour:'03 — 05',
    shu:[
      {role:'Jing-Pozo',     p:'P-11', el:'Madera'},
      {role:'Ying-Manantial',p:'P-10', el:'Fuego'},
      {role:'Shu-Arroyo',    p:'P-9',  el:'Tierra'},
      {role:'Jing-Río',      p:'P-8',  el:'Metal'},
      {role:'He-Mar',        p:'P-5',  el:'Agua'},
    ]},
  { code:'IG', name:'I. Grueso',      org:'大肠', polarity:'yang', elem:'Metal',  hour:'05 — 07',
    shu:[
      {role:'Jing-Pozo',     p:'IG-1', el:'Metal'},
      {role:'Ying-Manantial',p:'IG-2', el:'Agua'},
      {role:'Shu-Arroyo',    p:'IG-3', el:'Madera'},
      {role:'Jing-Río',      p:'IG-5', el:'Fuego'},
      {role:'He-Mar',        p:'IG-11',el:'Tierra'},
    ]},
  { code:'E',  name:'Estómago',       org:'胃', polarity:'yang', elem:'Tierra', hour:'07 — 09',
    shu:[
      {role:'Jing-Pozo',     p:'E-45', el:'Metal'},
      {role:'Ying-Manantial',p:'E-44', el:'Agua'},
      {role:'Shu-Arroyo',    p:'E-43', el:'Madera'},
      {role:'Jing-Río',      p:'E-41', el:'Fuego'},
      {role:'He-Mar',        p:'E-36', el:'Tierra'},
    ]},
  { code:'B',  name:'Bazo',           org:'脾', polarity:'yin',  elem:'Tierra', hour:'09 — 11',
    shu:[
      {role:'Jing-Pozo',     p:'B-1',  el:'Madera'},
      {role:'Ying-Manantial',p:'B-2',  el:'Fuego'},
      {role:'Shu-Arroyo',    p:'B-3',  el:'Tierra'},
      {role:'Jing-Río',      p:'B-5',  el:'Metal'},
      {role:'He-Mar',        p:'B-9',  el:'Agua'},
    ]},
  { code:'C',  name:'Corazón',        org:'心', polarity:'yin',  elem:'Fuego',  hour:'11 — 13',
    shu:[
      {role:'Jing-Pozo',     p:'C-9',  el:'Madera'},
      {role:'Ying-Manantial',p:'C-8',  el:'Fuego'},
      {role:'Shu-Arroyo',    p:'C-7',  el:'Tierra'},
      {role:'Jing-Río',      p:'C-4',  el:'Metal'},
      {role:'He-Mar',        p:'C-3',  el:'Agua'},
    ]},
  { code:'ID', name:'I. Delgado',     org:'小肠', polarity:'yang', elem:'Fuego',  hour:'13 — 15',
    shu:[
      {role:'Jing-Pozo',     p:'ID-1', el:'Metal'},
      {role:'Ying-Manantial',p:'ID-2', el:'Agua'},
      {role:'Shu-Arroyo',    p:'ID-3', el:'Madera'},
      {role:'Jing-Río',      p:'ID-5', el:'Fuego'},
      {role:'He-Mar',        p:'ID-8', el:'Tierra'},
    ]},
  { code:'V',  name:'Vejiga',         org:'膀胱', polarity:'yang', elem:'Agua',   hour:'15 — 17',
    shu:[
      {role:'Jing-Pozo',     p:'V-67', el:'Metal'},
      {role:'Ying-Manantial',p:'V-66', el:'Agua'},
      {role:'Shu-Arroyo',    p:'V-65', el:'Madera'},
      {role:'Jing-Río',      p:'V-60', el:'Fuego'},
      {role:'He-Mar',        p:'V-40', el:'Tierra'},
    ]},
  { code:'R',  name:'Riñón',          org:'肾', polarity:'yin',  elem:'Agua',   hour:'17 — 19',
    shu:[
      {role:'Jing-Pozo',     p:'R-1',  el:'Madera'},
      {role:'Ying-Manantial',p:'R-2',  el:'Fuego'},
      {role:'Shu-Arroyo',    p:'R-3',  el:'Tierra'},
      {role:'Jing-Río',      p:'R-7',  el:'Metal'},
      {role:'He-Mar',        p:'R-10', el:'Agua'},
    ]},
  { code:'Pc', name:'Pericardio',     org:'心包', polarity:'yin',  elem:'Fuego',  hour:'19 — 21',
    shu:[
      {role:'Jing-Pozo',     p:'Pc-9', el:'Madera'},
      {role:'Ying-Manantial',p:'Pc-8', el:'Fuego'},
      {role:'Shu-Arroyo',    p:'Pc-7', el:'Tierra'},
      {role:'Jing-Río',      p:'Pc-5', el:'Metal'},
      {role:'He-Mar',        p:'Pc-3', el:'Agua'},
    ]},
  { code:'SJ', name:'San Jiao',       org:'三焦', polarity:'yang', elem:'Fuego',  hour:'21 — 23',
    shu:[
      {role:'Jing-Pozo',     p:'SJ-1', el:'Metal'},
      {role:'Ying-Manantial',p:'SJ-2', el:'Agua'},
      {role:'Shu-Arroyo',    p:'SJ-3', el:'Madera'},
      {role:'Jing-Río',      p:'SJ-6', el:'Fuego'},
      {role:'He-Mar',        p:'SJ-10',el:'Tierra'},
    ]},
  { code:'VB', name:'V. Biliar',      org:'胆', polarity:'yang', elem:'Madera', hour:'23 — 01',
    shu:[
      {role:'Jing-Pozo',     p:'VB-44',el:'Metal'},
      {role:'Ying-Manantial',p:'VB-43',el:'Agua'},
      {role:'Shu-Arroyo',    p:'VB-41',el:'Madera'},
      {role:'Jing-Río',      p:'VB-38',el:'Fuego'},
      {role:'He-Mar',        p:'VB-34',el:'Tierra'},
    ]},
  { code:'H',  name:'Hígado',         org:'肝', polarity:'yin',  elem:'Madera', hour:'01 — 03',
    shu:[
      {role:'Jing-Pozo',     p:'H-1',  el:'Madera'},
      {role:'Ying-Manantial',p:'H-2',  el:'Fuego'},
      {role:'Shu-Arroyo',    p:'H-3',  el:'Tierra'},
      {role:'Jing-Río',      p:'H-4',  el:'Metal'},
      {role:'He-Mar',        p:'H-8',  el:'Agua'},
    ]},
];

const ROLE_SHORT = {
  'Jing-Pozo':'井 Pozo',
  'Ying-Manantial':'荥 Manantial',
  'Shu-Arroyo':'输 Arroyo',
  'Jing-Río':'经 Río',
  'He-Mar':'合 Mar',
};

const ELEM_COLOR = {
  'Madera':'#2f5a3f',
  'Fuego' :'#a8312a',
  'Tierra':'#a87a2a',
  'Metal' :'#7a7a72',
  'Agua'  :'#2a4d7a',
};

// Fixed order around the circle: Fire (top), then clockwise Earth, Metal, Water, Wood
const ELEM_ORDER = ['Fuego', 'Tierra', 'Metal', 'Agua', 'Madera'];
// Classical Five-Shu order for the list (by ascent of qi):
// Yin canals: Wood (Jing-Pozo) → Fire (Ying) → Earth (Shu) → Metal (Jing-Río) → Water (He-Mar)
// Yang canals: Metal (Jing-Pozo) → Water (Ying) → Wood (Shu) → Fire (Jing-Río) → Earth (He-Mar)
const SHU_ORDER_YIN  = ['Madera', 'Fuego', 'Tierra', 'Metal', 'Agua'];
const SHU_ORDER_YANG = ['Metal', 'Agua', 'Madera', 'Fuego', 'Tierra'];
const ELEM_IDX = { 'Madera': 0, 'Fuego': 1, 'Tierra': 2, 'Metal': 3, 'Agua': 4 };
const ELEM_CHAR = { 'Madera': '木', 'Fuego': '火', 'Tierra': '土', 'Metal': '金', 'Agua': '水' };

// Helpers for sphere lighting
function hexToRgb(hex) {
  const rgbMatch = hex.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/);
  if (rgbMatch) return [parseInt(rgbMatch[1]), parseInt(rgbMatch[2]), parseInt(rgbMatch[3])];
  const m = hex.replace('#','').match(/.{2}/g);
  return m ? m.map(h => parseInt(h, 16)) : [0,0,0];
}
function lightenColor(hex, amount) {
  const [r,g,b] = hexToRgb(hex);
  const lerp = (c) => Math.round(c + (255 - c) * amount);
  return `rgb(${lerp(r)},${lerp(g)},${lerp(b)})`;
}
function darkenColor(hex, amount) {
  const [r,g,b] = hexToRgb(hex);
  const lerp = (c) => Math.round(c * (1 - amount));
  return `rgb(${lerp(r)},${lerp(g)},${lerp(b)})`;
}

function sortByElement(shu){
  return [...shu].sort((a,b)=> ELEM_ORDER.indexOf(a.el) - ELEM_ORDER.indexOf(b.el));
}
function sortShuList(shu, polarity){
  const order = polarity === 'yang' ? SHU_ORDER_YANG : SHU_ORDER_YIN;
  return [...shu].sort((a,b)=> order.indexOf(a.el) - order.indexOf(b.el));
}

// Simple anatomical line-art icons (60×60 box). Stroke uses currentColor.
const ICON_STROKE = '#a8312a';
const ICON_SOFT   = '#c47670';
const ICON_FILL   = 'rgba(168,49,42,0.06)';

const ORGAN_ICONS = {
  // Pulmón — real illustration, clipped into a circle
  P:  (uid) => `<image href="assets/img/organs/organ-P.png" x="-24" y="-14" width="108" height="108" preserveAspectRatio="xMidYMid meet"/>`,
  // Intestino Grueso — real illustration, radial fade
  IG: (uid) => `<image href="assets/img/organs/organ-IG.png" x="-24" y="-14" width="108" height="108" preserveAspectRatio="xMidYMid meet"/>`,
  // Estómago — J-shaped with rugae
  // Estómago — real illustration, radial fade
  E:  (uid) => `<image href="assets/img/organs/organ-E.png" x="-24" y="-14" width="108" height="108" preserveAspectRatio="xMidYMid meet"/>`,
  // Bazo — bean shape with hilum
  // Bazo — real illustration, radial fade
  B:  (uid) => `<image href="assets/img/organs/organ-B.png" x="-24" y="-14" width="108" height="108" preserveAspectRatio="xMidYMid meet"/>`,
  // Corazón — anatomical with vessels
  C:  `<g fill="none" stroke="${ICON_STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 6 C 22 12, 20 18, 18 22"/>
        <path d="M28 6 C 28 12, 30 16, 32 20"/>
        <path d="M36 6 C 38 10, 40 14, 42 20"/>
        <path d="M44 8 C 44 14, 44 20, 46 24"/>
        <path d="M14 24 C 8 32, 10 46, 22 52 C 34 56, 46 50, 50 40 C 54 30, 50 22, 44 20 C 38 18, 32 22, 32 28 C 32 22, 26 18, 20 20 C 17 21, 15 22, 14 24 Z" fill="${ICON_FILL}"/>
        <path d="M24 30 C 26 36, 28 42, 30 48" stroke="${ICON_SOFT}" stroke-width="1"/>
        <path d="M40 30 C 38 36, 36 42, 34 48" stroke="${ICON_SOFT}" stroke-width="1"/>
       </g>`,
  // Intestino Delgado — coiled loops
  ID: `<g fill="none" stroke="${ICON_STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 12 L 46 12 C 50 12, 50 16, 46 18 C 14 18, 14 24, 46 24 C 50 24, 50 28, 46 28 C 14 28, 14 34, 46 34 C 50 34, 50 38, 46 38 C 14 38, 14 44, 46 44 C 50 44, 50 48, 46 48 L 14 48"/>
        <path d="M14 12 C 10 12, 10 50, 14 48" stroke-width="1.2"/>
       </g>`,
  // Vejiga — bladder with ureters
  V:  `<g fill="none" stroke="${ICON_STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 8 L 24 18" stroke-width="1.2"/>
        <path d="M38 8 L 36 18" stroke-width="1.2"/>
        <path d="M30 50 L 30 56"/>
        <path d="M16 22 C 10 30, 10 44, 18 50 C 28 56, 42 54, 48 46 C 52 38, 50 26, 42 22 C 36 18, 24 18, 18 20 C 17 21, 16 21, 16 22 Z" fill="${ICON_FILL}"/>
        <path d="M22 32 C 26 34, 30 32, 32 28" stroke="${ICON_SOFT}" stroke-width="1"/>
        <path d="M40 36 C 36 38, 34 42, 34 46" stroke="${ICON_SOFT}" stroke-width="1"/>
       </g>`,
  // Riñón — kidney with renal artery and vein
  R:  `<g fill="none" stroke="${ICON_STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M28 12 C 14 12, 8 22, 8 32 C 8 44, 16 52, 26 52 C 32 52, 36 50, 36 46 C 36 42, 32 40, 30 38 C 28 36, 28 32, 30 30 C 32 28, 36 28, 40 28 C 48 28, 52 24, 52 18 C 52 14, 46 12, 38 12 C 34 12, 30 12, 28 12 Z" fill="${ICON_FILL}"/>
        <path d="M52 18 L 58 16" stroke-width="1.2"/>
        <path d="M52 22 L 58 24" stroke-width="1.2"/>
        <path d="M40 28 L 56 30" stroke-width="1.2" stroke="${ICON_SOFT}"/>
        <path d="M18 28 C 22 30, 26 32, 26 36" stroke="${ICON_SOFT}" stroke-width="1"/>
        <path d="M14 36 C 18 38, 22 40, 22 44" stroke="${ICON_SOFT}" stroke-width="1"/>
       </g>`,
  // Pericardio — heart enveloped by pericardial sac
  Pc: `<g fill="none" stroke="${ICON_STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8 18 C 6 32, 10 50, 24 56 C 40 60, 54 52, 56 38 C 58 24, 50 14, 40 12" stroke-dasharray="2.5 2" stroke="${ICON_SOFT}" stroke-width="1.2"/>
        <path d="M22 14 C 22 18, 22 22, 24 24"/>
        <path d="M34 14 C 34 18, 36 22, 38 24"/>
        <path d="M16 26 C 12 32, 14 44, 24 50 C 34 54, 44 50, 48 42 C 52 32, 46 24, 40 24 C 34 24, 30 28, 30 32 C 30 28, 26 24, 20 24 C 18 24, 17 25, 16 26 Z" fill="${ICON_FILL}"/>
       </g>`,
  // San Jiao — three burners stacked
  SJ: `<g fill="none" stroke="${ICON_STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="12" y="10" width="36" height="14" rx="3" fill="${ICON_FILL}"/>
        <rect x="12" y="26" width="36" height="14" rx="3" fill="${ICON_FILL}"/>
        <rect x="12" y="42" width="36" height="14" rx="3" fill="${ICON_FILL}"/>
        <path d="M18 17 L 42 17" stroke="${ICON_SOFT}" stroke-width="1"/>
        <path d="M18 33 L 42 33" stroke="${ICON_SOFT}" stroke-width="1"/>
        <path d="M18 49 L 42 49" stroke="${ICON_SOFT}" stroke-width="1"/>
        <text x="30" y="20" text-anchor="middle" font-family="Noto Serif, serif" font-size="6" fill="${ICON_STROKE}" font-weight="600">上</text>
        <text x="30" y="36" text-anchor="middle" font-family="Noto Serif, serif" font-size="6" fill="${ICON_STROKE}" font-weight="600">中</text>
        <text x="30" y="52" text-anchor="middle" font-family="Noto Serif, serif" font-size="6" fill="${ICON_STROKE}" font-weight="600">下</text>
       </g>`,
  // Vesícula Biliar — pear-shaped
  VB: `<g fill="none" stroke="${ICON_STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M28 6 L 28 12" stroke-width="1.5"/>
        <path d="M30 12 C 32 14, 32 18, 30 20" stroke="${ICON_SOFT}" stroke-width="1.2"/>
        <path d="M22 22 C 14 26, 10 38, 16 48 C 22 56, 38 56, 44 48 C 50 38, 46 26, 38 22 C 34 20, 26 20, 22 22 Z" fill="${ICON_FILL}"/>
        <path d="M28 34 C 32 36, 36 40, 36 44" stroke="${ICON_SOFT}" stroke-width="1"/>
       </g>`,
  // Hígado — large lobed organ with falciform ligament
  H:  `<g fill="none" stroke="${ICON_STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 22 C 6 16, 12 14, 22 14 L 50 14 C 56 14, 56 22, 54 30 C 50 42, 38 52, 24 52 C 12 52, 6 44, 6 32 Z" fill="${ICON_FILL}"/>
        <path d="M30 14 C 30 26, 28 38, 22 50" stroke-width="1.4"/>
        <path d="M34 22 C 40 22, 46 22, 50 24" stroke="${ICON_SOFT}" stroke-width="1"/>
        <path d="M36 32 C 42 32, 48 30, 50 28" stroke="${ICON_SOFT}" stroke-width="1"/>
        <path d="M14 28 C 18 32, 22 34, 26 32" stroke="${ICON_SOFT}" stroke-width="1"/>
       </g>`,
};

function buildCircle(m, uid){
  uid = uid || m.code;
  const cx = 150, cy = 150, r = 105;
  const ordered = sortByElement(m.shu);
  // 5 dots evenly around the circle, starting at top
  const dots = ordered.map((s,i)=>{
    const ang = -Math.PI/2 + (i*2*Math.PI/5);
    return {
      x: cx + r*Math.cos(ang),
      y: cy + r*Math.sin(ang),
      ang,
      ...s,
    };
  });
  const polyPts = dots.map(d=>`${d.x},${d.y}`).join(' ');
  return `
    <svg viewBox="0 0 300 300" aria-label="${m.name}">
      <defs>
        <radialGradient id="bg-${uid}" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stop-color="rgba(255,255,255,.7)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
        </radialGradient>
        ${Object.entries(ELEM_COLOR).map(([elem, color], i) => `
        <radialGradient id="sphere-${uid}-${i}" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stop-color="${lightenColor(color, 0.55)}"/>
          <stop offset="55%" stop-color="${color}"/>
          <stop offset="100%" stop-color="${darkenColor(color, 0.35)}"/>
        </radialGradient>`).join('')}
      </defs>
      <circle cx="${cx}" cy="${cy}" r="${r+12}" fill="url(#bg-${uid})" stroke="#cdb78a" stroke-width="0.6"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#b89c6a" stroke-width="1"/>
      <circle cx="${cx}" cy="${cy}" r="${r-8}" fill="none" stroke="#cdb78a" stroke-width="0.5" stroke-dasharray="2 3"/>
      <polygon points="${polyPts}" fill="rgba(168,49,42,.05)" stroke="#a8312a" stroke-width="0.8" stroke-opacity=".5"/>
      ${dots.map(d=>{
        const c = ELEM_COLOR[d.el] || '#221b14';
        // place label outside the circle, on the radial line
        const lblR = r + 22;
        const lx = cx + lblR*Math.cos(d.ang);
        const ly = cy + lblR*Math.sin(d.ang);
        // anchor based on angle
        let anchor = 'middle';
        if (Math.cos(d.ang) > 0.3) anchor = 'start';
        else if (Math.cos(d.ang) < -0.3) anchor = 'end';
        const dy = (Math.sin(d.ang) > 0.3) ? 10 : (Math.sin(d.ang) < -0.3 ? -2 : 4);
        return `
          <g class="${(window.POINT_DETAILS && window.POINT_DETAILS[d.p]) ? 'clickable' : ''}" ${(window.POINT_DETAILS && window.POINT_DETAILS[d.p]) ? `data-point="${d.p}"` : ''}>
            <circle cx="${d.x}" cy="${d.y}" r="18" fill="${c}" opacity="0.10"/>
            <circle class="ring" cx="${d.x}" cy="${d.y}" r="13" fill="url(#sphere-${uid}-${ELEM_IDX[d.el]})" stroke="${darkenColor(c, 0.3)}" stroke-width="0.8"/>
            <ellipse cx="${d.x - 3.5}" cy="${d.y - 4}" rx="4.5" ry="2.6" fill="rgba(255,255,255,0.45)"/>
            <text x="${d.x}" y="${d.y+4.5}" text-anchor="middle" font-family="Noto Serif, serif" font-size="14" fill="#fff" font-weight="700" style="paint-order:stroke;stroke:rgba(0,0,0,0.28);stroke-width:0.5">${ELEM_CHAR[d.el]||''}</text>
            <text x="${lx}" y="${ly+dy}" text-anchor="${anchor}" font-family="JetBrains Mono, monospace" font-size="12" fill="${c}" font-weight="700">${d.p}</text>
          </g>`;
      }).join('')}
      <g transform="translate(${cx-30},${cy-44})" opacity="0.95">${(typeof ORGAN_ICONS[m.code]==='function' ? ORGAN_ICONS[m.code](uid) : ORGAN_ICONS[m.code])||''}</g>
    </svg>
  `;
}

const SYN_TYPE_LABEL = {
  insuficiencia: 'Insuf.',
  exceso: 'Exceso',
  mixto: 'Mixto',
};

function buildSyndromesBack(m, _borderColor, _accent){
  const data = (window.ORGAN_SYNDROMES || {})[m.code];
  const details = window.POINT_DETAILS || {};
  if(!data || !Array.isArray(data.syndromes) || !data.syndromes.length){
    return `
      <div class="meridian meridian-face meridian-back" style="border:2px solid ${_borderColor};box-shadow:0 0 0 1px ${lightenColor(_borderColor,0.7)} inset;--card-accent:${_accent};">
        <span class="meridian-tri-tl"></span><span class="meridian-tri-tr"></span><span class="meridian-tri-bl"></span><span class="meridian-tri-br"></span>
        <div class="meridian-head syn-head">
          <span class="meridian-name">${m.name} <small class="syn-ch">${m.org||''}</small></span>
          <button type="button" class="card-flip-btn is-back" aria-label="Volver a puntos de ${m.name}">↺ Puntos</button>
        </div>
        <p class="syn-physio">Síndromes en preparación.</p>
      </div>`;
  }
  const itemsHTML = data.syndromes.map((s) => {
    const typeKey = SYN_TYPE_LABEL[s.type] ? s.type : 'mixto';
    const ptsHTML = (s.points || []).map(pt => {
      if(details[pt]){
        return `<button type="button" class="syn-pt clickable" data-point="${pt}">${pt}</button>`;
      }
      return `<span class="syn-pt">${pt}</span>`;
    }).join('');
    return `
      <div class="syn-item">
        <button type="button" class="syn-toggle" aria-expanded="false">
          <span class="syn-t-main">
            <span class="syn-name">${s.name}</span>
            <span class="syn-zh">${s.chinese}</span>
          </span>
          <span class="syn-t-right">
            <span class="syn-badge type-${typeKey}">${SYN_TYPE_LABEL[typeKey]}</span>
            <span class="syn-chev" aria-hidden="true">▾</span>
          </span>
        </button>
        <div class="syn-body">
          <div class="syn-row">
            <span class="syn-lbl">Mecanismo</span>
            <p class="syn-txt">${s.mechanism}</p>
          </div>
          <div class="syn-row">
            <span class="syn-lbl">Signos clave</span>
            <p class="syn-txt">${s.signs}</p>
          </div>
          <div class="syn-tp-grid">
            <div class="syn-row">
              <span class="syn-lbl">Lengua</span>
              <p class="syn-txt">${s.tongue}</p>
            </div>
            <div class="syn-row">
              <span class="syn-lbl">Pulso</span>
              <p class="syn-txt">${s.pulse}</p>
            </div>
          </div>
          <div class="syn-row">
            <span class="syn-lbl">Principio</span>
            <p class="syn-txt">${s.principle}</p>
          </div>
          <div class="syn-row">
            <span class="syn-lbl">Puntos</span>
            <div class="syn-points">${ptsHTML}</div>
          </div>
        </div>
      </div>`;
  }).join('');
  return `
    <div class="meridian meridian-face meridian-back" style="border:2px solid ${_borderColor};box-shadow:0 0 0 1px ${lightenColor(_borderColor,0.7)} inset;--card-accent:${_accent};">
      <span class="meridian-tri-tl"></span><span class="meridian-tri-tr"></span><span class="meridian-tri-bl"></span><span class="meridian-tri-br"></span>
      <div class="meridian-head syn-head">
        <span class="meridian-name">${data.organ} <small class="syn-ch">${data.chinese}</small></span>
        <button type="button" class="card-flip-btn is-back" aria-label="Volver a puntos de ${m.name}">↺ Puntos</button>
      </div>
      <div class="syn-sub">Síndromes Zang-Fu · ${data.syndromes.length} patrones</div>
      <p class="syn-physio">${data.physiology}</p>
      <div class="syn-list">${itemsHTML}</div>
    </div>`;
}

function buildMeridianCard(m, uid){
  const _c = ELEM_COLOR[m.elem];
  const _borderColor = lightenColor(_c, 0.22);
  const _accent = darkenColor(_c, 0.1);
  return `
    <div class="meridian-flip" data-meridian="${m.code}">
      <div class="meridian-flip-inner">
        <div class="meridian meridian-face meridian-front" style="border:2px solid ${_borderColor};box-shadow:0 0 0 1px ${lightenColor(_borderColor,0.7)} inset;--card-accent:${_accent};">
          <span class="meridian-tri-tl"></span><span class="meridian-tri-tr"></span><span class="meridian-tri-bl"></span><span class="meridian-tri-br"></span>
          <div class="meridian-head">
            <span class="meridian-name">${m.name}</span>
            <span class="meridian-head-r">
              <span class="meridian-code">${m.code}</span>
              <button type="button" class="card-flip-btn" aria-pressed="false" aria-label="Ver síndromes de ${m.name}">↻ Síndromes</button>
            </span>
          </div>
          <div class="yinyang ${m.polarity}">
            <span class="dot"></span>
            <span>${m.polarity}</span>
            <span style="opacity:.4">·</span>
            <span class="elem">${m.elem}</span>
            <span class="hour">${m.hour}</span>
          </div>
          <div class="shu-circle">${buildCircle(m, uid)}</div>
          <div class="shu-points">
            ${sortShuList(m.shu, m.polarity).map(s=>{
              const d = (window.POINT_DETAILS||{})[s.p] || {};
              const hasDetail = !!d.name;
              const elColor = ELEM_COLOR[s.el] || '#221b14';
              const lblHtml = d.chinese
                ? `<span class="ch-name">${d.chinese}</span><span class="py-name">${d.name||''}</span>`
                : (ROLE_SHORT[s.role]||s.role);
              const cls = hasDetail ? 'shu-row clickable' : 'shu-row';
              const dataAttr = hasDetail ? `data-point="${s.p}"` : '';
              return `
              <span class="lbl ${cls}" style="--el-c:${elColor}" ${dataAttr}><span class="swatch" style="background:${elColor}"></span>${lblHtml}</span>
              <span class="val ${cls}" style="--orb-hi:${lightenColor(elColor, 0.50)};--orb-mid:${elColor};--orb-deep:${darkenColor(elColor, 0.38)};--orb-ring:${darkenColor(elColor, 0.25)};" ${dataAttr}>${s.p}</span>
            `;
            }).join('')}
          </div>
        </div>
        ${buildSyndromesBack(m, _borderColor, _accent)}
      </div>
    </div>
  `;
}

/* ===================== EXTRAORDINARY VESSELS (REN MAI & DU MAI) ===================== */
function resolvePointCode(code){
  if(!code) return null;
  const details = window.POINT_DETAILS || {};
  if(details[code]) return code;
  const low = String(code).trim().toLowerCase();
  const match = Object.keys(details).find(k => k.toLowerCase() === low);
  return match || null;
}

function buildExtraVesselSVG(v, uid){
  const isRen = v.code === 'Ren';
  const strokeMain = v.accent;
  const softFill = isRen ? 'rgba(53,84,140,0.08)' : 'rgba(168,106,24,0.08)';
  const pathGlow = isRen ? 'rgba(92,138,224,0.38)' : 'rgba(224,162,48,0.42)';
  const silhouette = isRen
    ? `<g fill="${softFill}" stroke="#b89c6a" stroke-width="1.2" stroke-linejoin="round">
         <ellipse cx="150" cy="36" rx="22" ry="26"/>
         <path d="M138 60 L138 74 C112 78, 86 92, 74 114 L94 128 L104 112 L106 184 C104 206, 98 228, 96 248 L128 264 L172 264 L204 248 C202 228, 196 206, 194 184 L196 112 L206 128 L226 114 C214 92, 188 78, 162 74 L162 60"/>
       </g>
       <g stroke="#c6b186" stroke-width="0.8" stroke-dasharray="3 4" fill="none">
         <path d="M108 118 Q150 132 192 118"/>
         <path d="M108 164 Q150 172 192 164"/>
         <path d="M102 220 Q150 228 198 220"/>
       </g>
       <path d="M150 258 L150 50" stroke="${pathGlow}" stroke-width="6" stroke-linecap="round"/>
       <path d="M150 258 L150 50" stroke="${strokeMain}" stroke-width="2.2" stroke-linecap="round"/>
       <text x="64" y="130" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#7a6a52">PECHO</text>
       <text x="64" y="168" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#7a6a52">ABDOMEN</text>
       <text x="64" y="226" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#7a6a52">PELVIS</text>
       <text x="236" y="70" text-anchor="start" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#7a6a52">CUELLO</text>
       <text x="236" y="256" text-anchor="start" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#7a6a52">PERINÉ</text>`
    : `<g fill="${softFill}" stroke="#b89c6a" stroke-width="1.2" stroke-linejoin="round">
         <ellipse cx="150" cy="36" rx="22" ry="25"/>
         <path d="M138 60 L138 78 C110 82, 84 96, 74 118 L94 130 L106 114 L108 188 C104 208, 96 226, 98 250 L134 264 L166 264 L202 250 C204 226, 196 208, 192 188 L194 114 L206 130 L226 118 C216 96, 190 82, 162 78 L162 60"/>
         <path d="M114 106 L132 146 L112 158 Z" fill="none" stroke="#c6b186" stroke-width="0.9"/>
         <path d="M186 106 L168 146 L188 158 Z" fill="none" stroke="#c6b186" stroke-width="0.9"/>
       </g>
       <g stroke="#c6b186" stroke-width="0.8" stroke-dasharray="2 3" fill="none">
         <line x1="126" y1="100" x2="174" y2="100"/>
         <line x1="124" y1="150" x2="176" y2="150"/>
         <line x1="122" y1="204" x2="178" y2="204"/>
       </g>
       <path d="M150 258 L150 18" stroke="${pathGlow}" stroke-width="6" stroke-linecap="round"/>
       <path d="M150 258 L150 18" stroke="${strokeMain}" stroke-width="2.2" stroke-linecap="round"/>
       <text x="64" y="24" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#7a6a52">VÉRTEX</text>
       <text x="64" y="103" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#7a6a52">C7</text>
       <text x="64" y="153" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#7a6a52">T7</text>
       <text x="64" y="207" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#7a6a52">L2</text>
       <text x="236" y="72" text-anchor="start" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#7a6a52">NUCA</text>
       <text x="236" y="256" text-anchor="start" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#7a6a52">CÓCCIX</text>`;

  const nodesHTML = (v.keyNodes || []).map((n, idx) => {
    const resolved = resolvePointCode(n.code);
    const side = isRen ? (idx % 2 === 0 ? 1 : -1) : (n.code === 'Du-26' ? 1 : (idx % 2 === 0 ? 1 : -1));
    const tx = n.x + side * 19;
    const anchor = side > 0 ? 'start' : 'end';
    const ty = n.code === 'Du-20' ? n.y + 4 : n.y + 3.5;
    return `
      <g class="${resolved ? 'clickable' : ''}" ${resolved ? `data-point="${resolved}"` : ''} data-ev-mode="complete">
        <circle cx="${n.x}" cy="${n.y}" r="11" fill="${strokeMain}" opacity="0.16"/>
        <circle class="ring" cx="${n.x}" cy="${n.y}" r="6.8" fill="url(#ev-node-${uid})" stroke="${darkenColor(strokeMain, 0.35)}" stroke-width="0.9"/>
        <ellipse cx="${n.x - 1.8}" cy="${n.y - 2.1}" rx="2.3" ry="1.3" fill="rgba(255,255,255,0.55)"/>
        <text x="${tx}" y="${ty}" text-anchor="${anchor}" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="${strokeMain}">${n.code}</text>
      </g>`;
  }).join('');

  return `
    <svg viewBox="0 0 300 280" aria-label="Recorrido de ${v.name}">
      <defs>
        <radialGradient id="ev-bg-${uid}" cx="50%" cy="48%" r="54%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.72)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
        </radialGradient>
        <radialGradient id="ev-node-${uid}" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stop-color="${lightenColor(strokeMain, 0.58)}"/>
          <stop offset="55%" stop-color="${strokeMain}"/>
          <stop offset="100%" stop-color="${darkenColor(strokeMain, 0.36)}"/>
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="300" height="280" rx="10" fill="url(#ev-bg-${uid})"/>
      ${silhouette}
      ${nodesHTML}
    </svg>`;
}

function buildExtraVesselPointRow(item, v){
  const code = resolvePointCode(item.code) || item.code;
  const d = (window.POINT_DETAILS || {})[code] || {};
  const hasDetail = !!d.name;
  const keyCls = item.isKey ? ' is-key' : '';
  const ch = d.chinese ? `<span class="ev-ch">${d.chinese}</span>` : '';
  const py = d.name ? `<span class="ev-py">${d.name}</span>` : '';
  const role = item.role ? `<span class="ev-role">${item.role}</span>` : '';
  const shortNum = code.replace(/^(Ren|Du)-/i, '');
  const prefix = code.startsWith('Du') ? 'Du' : 'Ren';
  return `
    <div class="ev-row${keyCls}">
      <button type="button" class="ev-lbl${hasDetail ? ' clickable' : ''}" ${hasDetail ? `data-point="${code}"` : ''} data-ev-mode="complete">
        <span class="ev-dot" aria-hidden="true"></span>
        <span class="ev-lbl-copy">
          <span class="ev-lbl-top">${ch}${py}</span>
          ${role}
        </span>
      </button>
      <button type="button" class="ev-orb${keyCls}${hasDetail ? ' clickable' : ''}" style="--ev-hi:${v.orbPalette.hi};--ev-mid:${v.orbPalette.mid};--ev-deep:${v.orbPalette.deep};--ev-accent:${v.accent};" ${hasDetail ? `data-point="${code}"` : ''} data-ev-mode="complete" aria-label="Ver ficha completa de ${code}">
        <span>${prefix}-${shortNum}</span>
      </button>
    </div>`;
}

function buildExtraVesselBack(v, borderColor, accent){
  const back = v.back || { physiology: '', items: [] };
  const itemsHTML = (back.items || []).map(item => {
    const typeKey = SYN_TYPE_LABEL[item.type] ? item.type : 'mixto';
    const ptsHTML = (item.points || []).map(pt => {
      const resolved = resolvePointCode(pt);
      if(resolved){
        return `<button type="button" class="syn-pt clickable" data-point="${resolved}" data-ev-mode="complete">${resolved}</button>`;
      }
      return `<span class="syn-pt">${pt}</span>`;
    }).join('');
    return `
      <div class="syn-item">
        <button type="button" class="syn-toggle" aria-expanded="false">
          <span class="syn-t-main">
            <span class="syn-name">${item.name}</span>
            <span class="syn-zh">${item.chinese}</span>
          </span>
          <span class="syn-t-right">
            <span class="syn-badge type-${typeKey}">${SYN_TYPE_LABEL[typeKey]}</span>
            <span class="syn-chev" aria-hidden="true">▾</span>
          </span>
        </button>
        <div class="syn-body">
          <div class="syn-row">
            <span class="syn-lbl">Fisiología y trayecto</span>
            <p class="syn-txt">${item.mechanism}</p>
          </div>
          <div class="syn-row">
            <span class="syn-lbl">Manifestaciones / alcance</span>
            <p class="syn-txt">${item.signs}</p>
          </div>
          <div class="syn-row">
            <span class="syn-lbl">Puntos clave</span>
            <div class="syn-points">${ptsHTML}</div>
          </div>
        </div>
      </div>`;
  }).join('');

  return `
    <div class="meridian meridian-face meridian-back" style="border:2px solid ${borderColor};box-shadow:0 0 0 1px ${lightenColor(borderColor,0.7)} inset;--card-accent:${accent};">
      <span class="meridian-tri-tl"></span><span class="meridian-tri-tr"></span><span class="meridian-tri-bl"></span><span class="meridian-tri-br"></span>
      <div class="meridian-head syn-head">
        <span class="meridian-name">${v.name} <small class="syn-ch">${v.chinese}</small></span>
        <button type="button" class="card-flip-btn is-back" aria-label="Volver a puntos de ${v.name}">↺ Puntos</button>
      </div>
      <div class="syn-sub">${v.subtitle} · Teoría y patologías</div>
      <p class="syn-physio">${back.physiology}</p>
      <div class="ev-back-keys">
        <button type="button" class="ev-key-chip${resolvePointCode(v.opening)?' clickable':''}" ${resolvePointCode(v.opening)?`data-point="${resolvePointCode(v.opening)}" data-ev-mode="complete"`:'disabled'}><b>Apertura</b> ${v.opening}</button>
        <button type="button" class="ev-key-chip${resolvePointCode(v.coupled)?' clickable':''}" ${resolvePointCode(v.coupled)?`data-point="${resolvePointCode(v.coupled)}" data-ev-mode="complete"`:'disabled'}><b>Acoplado</b> ${v.coupled}</button>
        <button type="button" class="ev-key-chip${resolvePointCode(v.luo)?' clickable':''}" ${resolvePointCode(v.luo)?`data-point="${resolvePointCode(v.luo)}" data-ev-mode="complete"`:'disabled'}><b>Luo</b> ${v.luo}</button>
      </div>
      <div class="syn-list">${itemsHTML}</div>
    </div>`;
}

function buildExtraVesselCard(v, uid){
  const borderColor = lightenColor(v.border, 0.22);
  const accent = v.accent;
  const allPoints = (v.regions || []).flatMap(r => r.points);
  const tabsHTML = [
    ...(v.regions || []).map((r, i) =>
      `<button type="button" class="ev-tab${i === 0 ? ' active' : ''}" data-region="${r.id}" aria-pressed="${i === 0 ? 'true' : 'false'}">${r.label} <small>${r.range}</small></button>`
    ),
    `<button type="button" class="ev-tab" data-region="all" aria-pressed="false">Todos <small>${v.count}</small></button>`
  ].join('');
  const panelsHTML = [
    ...(v.regions || []).map((r, i) =>
      `<div class="ev-panel${i === 0 ? ' active' : ''}" data-region-panel="${r.id}">${r.points.map(item => buildExtraVesselPointRow(item, v)).join('')}</div>`
    ),
    `<div class="ev-panel" data-region-panel="all">${allPoints.map(item => buildExtraVesselPointRow(item, v)).join('')}</div>`
  ].join('');

  return `
    <div class="meridian-flip ev-card ev-${v.code.toLowerCase()}" data-vessel="${v.code}" style="--ev-accent:${accent};--ev-hi:${v.orbPalette.hi};--ev-mid:${v.orbPalette.mid};--ev-deep:${v.orbPalette.deep};">
      <div class="meridian-flip-inner">
        <div class="meridian meridian-face meridian-front" style="border:2px solid ${borderColor};box-shadow:0 0 0 1px ${lightenColor(borderColor,0.7)} inset;--card-accent:${accent};">
          <span class="meridian-tri-tl"></span><span class="meridian-tri-tr"></span><span class="meridian-tri-bl"></span><span class="meridian-tri-br"></span>
          <div class="meridian-head">
            <span class="meridian-name">${v.name} <small class="ev-zh-head">${v.chinese}</small></span>
            <span class="meridian-head-r">
              <span class="meridian-code ev-count-pill">${v.count} pts</span>
              <button type="button" class="card-flip-btn" aria-pressed="false" aria-label="Ver teoría de ${v.name}">↻ Teoría</button>
            </span>
          </div>
          <div class="yinyang ev-meta-row ${v.polarity}">
            <span class="dot" style="background:${accent}"></span>
            <span>${v.subtitle}</span>
          </div>
          <div class="ev-keys-bar">
            <button type="button" class="ev-key-chip${resolvePointCode(v.opening)?' clickable':''}" ${resolvePointCode(v.opening)?`data-point="${resolvePointCode(v.opening)}" data-ev-mode="complete"`:'disabled'}><b>Apertura</b> ${v.opening}</button>
            <button type="button" class="ev-key-chip${resolvePointCode(v.coupled)?' clickable':''}" ${resolvePointCode(v.coupled)?`data-point="${resolvePointCode(v.coupled)}" data-ev-mode="complete"`:'disabled'}><b>Acoplado</b> ${v.coupled}</button>
            <button type="button" class="ev-key-chip${resolvePointCode(v.luo)?' clickable':''}" ${resolvePointCode(v.luo)?`data-point="${resolvePointCode(v.luo)}" data-ev-mode="complete"`:'disabled'}><b>Luo</b> ${v.luo}</button>
          </div>
          <div class="ev-diagram">${buildExtraVesselSVG(v, uid)}</div>
          <div class="ev-tabs" role="tablist" aria-label="Regiones de ${v.name}">${tabsHTML}</div>
          <div class="ev-panels">${panelsHTML}</div>
        </div>
        ${buildExtraVesselBack(v, borderColor, accent)}
      </div>
    </div>`;
}

document.getElementById('meridians').innerHTML = meridians.map(buildMeridianCard).join('');

const extraVesselsEl = document.getElementById('extraVessels');
if(extraVesselsEl && window.EXTRAORDINARY_VESSELS){
  const list = [window.EXTRAORDINARY_VESSELS.Ren, window.EXTRAORDINARY_VESSELS.Du].filter(Boolean);
  extraVesselsEl.innerHTML = list.map(v => buildExtraVesselCard(v, v.code + '-desk')).join('');
  extraVesselsEl.addEventListener('click', e => {
    if(handleCardInteractiveClick(e)) return;
    const node = e.target.closest('g.clickable[data-point]');
    if(node){ openPointModal(node.getAttribute('data-point'), 'complete'); }
  });
}

/* ===================== clock ===================== */
function buildClock(){
  const cx = 250, cy = 250, R = 220;
  const ticks = [];
  // 12 sectors (30deg each), starting at 03:00 = top
  const order = ['P','IG','E','B','C','ID','V','R','Pc','SJ','VB','H'];
  const labels = ['Pulmón','I. Grueso','Estómago','Bazo','Corazón','I. Delgado','Vejiga','Riñón','Pericardio','San Jiao','V. Biliar','Hígado'];
  const hours  = ['03','05','07','09','11','13','15','17','19','21','23','01'];

  let sectors = '';
  for (let i=0; i<12; i++){
    const a0 = -Math.PI/2 + (i*Math.PI/6);
    const a1 = -Math.PI/2 + ((i+1)*Math.PI/6);
    const x0 = cx + R*Math.cos(a0), y0 = cy + R*Math.sin(a0);
    const x1 = cx + R*Math.cos(a1), y1 = cy + R*Math.sin(a1);
    const xi0 = cx + (R-44)*Math.cos(a0), yi0 = cy + (R-44)*Math.sin(a0);
    const xi1 = cx + (R-44)*Math.cos(a1), yi1 = cy + (R-44)*Math.sin(a1);
    const isYang = ['IG','E','ID','V','SJ','VB'].includes(order[i]);
    const fill = isYang ? 'rgba(168,49,42,.06)' : 'rgba(168,122,42,.06)';
    sectors += `<path d="M ${xi0} ${yi0} L ${x0} ${y0} A ${R} ${R} 0 0 1 ${x1} ${y1} L ${xi1} ${yi1} A ${R-44} ${R-44} 0 0 0 ${xi0} ${yi0} Z" fill="${fill}" stroke="#cdb78a" stroke-width="0.4"/>`;

    const am = (a0+a1)/2;
    const lr = R - 22;
    const lx = cx + lr*Math.cos(am), ly = cy + lr*Math.sin(am);
    sectors += `<text x="${lx}" y="${ly+4}" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="16" font-weight="600" fill="#221b14">${order[i]}</text>`;

    const hr = R - 6;
    const hx = cx + hr*Math.cos(am), hy = cy + hr*Math.sin(am);
    sectors += `<text x="${hx}" y="${hy+3}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#7a6a52">${hours[i]}</text>`;
  }

  return `
    <svg viewBox="0 0 500 500">
      <defs>
        <radialGradient id="clockBg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fbf6e8"/>
          <stop offset="100%" stop-color="rgba(244,236,220,0)"/>
        </radialGradient>
      </defs>
      <circle cx="${cx}" cy="${cy}" r="${R+8}" fill="url(#clockBg)" stroke="#b89c6a" stroke-width="1"/>
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#cdb78a" stroke-width="0.5"/>
      ${sectors}
      <circle cx="${cx}" cy="${cy}" r="${R-44}" fill="rgba(255,255,255,.5)" stroke="#b89c6a" stroke-width="0.8"/>
      <circle cx="${cx}" cy="${cy}" r="60" fill="#f4ecdc" stroke="#a8312a" stroke-width="0.8"/>
      <circle cx="${cx}" cy="${cy}" r="56" fill="none" stroke="#a8312a" stroke-width="0.4" stroke-dasharray="2 3"/>
      <text x="${cx}" y="${cy-6}" text-anchor="middle" font-family="Noto Serif, serif" font-size="20" fill="#a8312a" font-weight="700">子午</text>
      <text x="${cx}" y="${cy+12}" text-anchor="middle" font-family="Cormorant Garamond, serif" font-style="italic" font-size="13" fill="#4a3c2c">流注</text>
      <text x="${cx}" y="${cy+30}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#7a6a52" letter-spacing="2">ZI WU LIU ZHU</text>

      <!-- center mark + tick marks -->
      ${Array.from({length:12}).map((_,i)=>{
        const a = -Math.PI/2 + (i*Math.PI/6);
        const x1 = cx + (R)*Math.cos(a), y1 = cy + (R)*Math.sin(a);
        const x2 = cx + (R-44)*Math.cos(a), y2 = cy + (R-44)*Math.sin(a);
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#b89c6a" stroke-width="0.7"/>`;
      }).join('')}
    </svg>
  `;
}
document.getElementById('clock').innerHTML = buildClock();

/* ===================== table column hover ===================== */
const table = document.getElementById('commands-table');
const headers = table.querySelectorAll('thead th[data-col]');
headers.forEach(th=>{
  const col = +th.dataset.col;
  const cells = table.querySelectorAll(`tbody tr td:nth-child(${col+2})`);
  th.addEventListener('mouseenter', ()=> cells.forEach(c=>c.classList.add('col-hover')));
  th.addEventListener('mouseleave', ()=> cells.forEach(c=>c.classList.remove('col-hover')));
});
// also on td hover
table.querySelectorAll('tbody td').forEach(td=>{
  const idx = [...td.parentElement.children].indexOf(td); // 0=row header
  td.addEventListener('mouseenter', ()=>{
    table.querySelectorAll(`tbody tr td:nth-child(${idx+1})`).forEach(c=>c.classList.add('col-hover'));
  });
  td.addEventListener('mouseleave', ()=>{
    table.querySelectorAll(`tbody tr td:nth-child(${idx+1})`).forEach(c=>c.classList.remove('col-hover'));
  });
});

/* ===================== point modal ===================== */
const modal = document.getElementById('pointModal');
const modalBody = document.getElementById('pointModalBody');
const modalClose = document.getElementById('pointModalClose');
const modalPrev = document.getElementById('pointModalPrev');
const modalNext = document.getElementById('pointModalNext');
let pmCurrentMode = 'full';

function getMeridianSeries(meridianName){
  const details = window.POINT_DETAILS || {};
  return Object.keys(details)
    .filter(k => details[k].meridian === meridianName)
    .sort((a,b) => {
      const na = parseFloat((a.match(/-([\d.]+)/)||[])[1]) || 0;
      const nb = parseFloat((b.match(/-([\d.]+)/)||[])[1]) || 0;
      return na - nb;
    });
}

function openPointModal(code, mode){
  const resolvedCode = resolvePointCode(code);
  const d = resolvedCode ? (window.POINT_DETAILS||{})[resolvedCode] : null;
  if(!d) return;
  code = resolvedCode;
  pmCurrentMode = mode || pmCurrentMode || 'full';
  const series = getMeridianSeries(d.meridian);
  const idx = series.indexOf(code);
  const prevCode = idx > 0 ? series[idx-1] : null;
  const nextCode = idx >= 0 && idx < series.length-1 ? series[idx+1] : null;
  if(modalPrev){ if(prevCode){ modalPrev.removeAttribute('disabled'); modalPrev.onclick = () => openPointModal(prevCode, pmCurrentMode); } else { modalPrev.setAttribute('disabled',''); modalPrev.onclick = null; } }
  if(modalNext){ if(nextCode){ modalNext.removeAttribute('disabled'); modalNext.onclick = () => openPointModal(nextCode, pmCurrentMode); } else { modalNext.setAttribute('disabled',''); modalNext.onclick = null; } }
  const elemColor = ELEM_COLOR[d.element] || (d.meridian === 'Ren Mai' ? '#35548c' : (d.meridian === 'Du Mai' ? '#a86a18' : 'var(--ink)'));
  // Modes:
  //   'full'          (sphere click)  → image + location text + functions  [DEFAULT]
  //   'location-rich' (code click)    → image + clinical key + paso a paso + indicaciones + técnica + combos + nota
  //   'name-only'     (name click)    → origen del nombre only
  //   'complete'      (Ren/Du click)  → full unified study sheet
  mode = mode || 'full';
  const showLocation   = mode === 'full' || mode === 'location-rich' || mode === 'complete';
  const showFunctions  = mode === 'full' || mode === 'complete';
  const showRich       = mode === 'location-rich' || mode === 'complete';
  const showNameOrigin = mode === 'name-only' || mode === 'complete';
  modalBody.innerHTML = `
    <div class="point-modal-header">
      <div class="pm-eyebrow">
        <span>Meridiano · ${d.meridian}</span>
        ${d.element && d.element !== '—' ? `<span class="pm-elem" style="background:${elemColor}">${d.element}</span>` : ''}
      </div>
      <div class="pm-title">
        <span>${d.name}</span>
        <span class="ch">${d.chinese||''}</span>
        <span class="code">${code}</span>
      </div>
      <div class="pm-subtitle">«${d.spanish}»</div>
      <div class="pm-types">${(d.types||[]).map(t=>`<span>${t}</span>`).join('')}</div>
    </div>
    ${showLocation && !showRich ? `
    <div class="pm-section">
      <div class="pm-label">Localización</div>
      <div class="pm-location-row">
        ${d.image ? `<img class="pm-point-img" src="${d.image}" alt="Ilustración de ${code}" />` : ''}
        <div class="pm-location">${d.location||''}</div>
      </div>
    </div>` : ''}
    ${showRich ? `
      ${d.image ? `
      <div class="pm-section">
        <div class="pm-location-row">
          <img class="pm-point-img" src="${d.image}" alt="Ilustración de ${code}" />
          <div class="pm-location"><div class="pm-label">Localización</div>${d.location||''}</div>
        </div>
      </div>` : `
      <div class="pm-section">
        <div class="pm-label">Localización</div>
        <div class="pm-location">${d.location||''}</div>
      </div>`}
      ${d.clinicalKey ? `
      <div class="pm-clinical-key">
        <div class="pm-label">Clave clínica</div>
        <p>${d.clinicalKey}</p>
      </div>` : ''}
      ${(d.locationSteps || d.indications || d.technique || d.combinations) ? `
      <div class="pm-grid">
        ${d.locationSteps ? `
        <div class="pm-section">
          <div class="pm-label">Localización paso a paso</div>
          <ol class="pm-steps">
            ${d.locationSteps.map(s => `<li>${s}</li>`).join('')}
          </ol>
        </div>` : ''}
        ${d.indications ? `
        <div class="pm-section">
          <div class="pm-label">Indicaciones principales</div>
          <ul class="pm-indications">
            ${d.indications.map(i => `<li>${i}</li>`).join('')}
          </ul>
        </div>` : ''}
        ${d.technique ? `
        <div class="pm-section">
          <div class="pm-label">Técnica de puntura</div>
          <div class="pm-technique">
            ${d.technique.depth     ? `<span class="k">Profundidad</span><span class="v">${d.technique.depth}</span>` : ''}
            ${d.technique.direction ? `<span class="k">Dirección</span><span class="v">${d.technique.direction}</span>` : ''}
            ${d.technique.moxa      ? `<span class="k">Moxibustión</span><span class="v">${d.technique.moxa}</span>` : ''}
            ${d.technique.deqi      ? `<span class="k">Sensación Deqi</span><span class="v">${d.technique.deqi}</span>` : ''}
          </div>
        </div>` : ''}
        ${d.combinations ? `
        <div class="pm-section">
          <div class="pm-label">Combinaciones clásicas</div>
          <ul class="pm-combos">
            ${d.combinations.map(c => `
              <li>
                <span class="chips">${(c.points||[]).map(p => `<span class="chip">${p}</span>`).join('')}</span>
                <span>${c.use||''}</span>
              </li>`).join('')}
          </ul>
        </div>` : ''}
      </div>` : ''}
      ${d.clinicalNote ? `
      <div class="pm-note">
        <div class="pm-label">Nota clínica</div>
        <p>${d.clinicalNote}</p>
      </div>` : ''}
    ` : ''}
    ${d.nameOrigin && showNameOrigin ? `
    <div class="pm-section">
      <div class="pm-label">Origen del nombre</div>
      <div class="pm-origin">
        <div class="pm-origin-chars">
          ${(d.nameOrigin.chars||[]).map(c => `
            <div class="pm-char">
              <div class="glyph">${c.char}</div>
              <div class="meta">
                <span class="py">${c.pinyin||''}</span>
                <span class="gloss">${c.meaning||''}</span>
              </div>
            </div>`).join('')}
        </div>
        <p class="pm-origin-text">${d.nameOrigin.explanation||''}</p>
      </div>
    </div>` : ''}
    ${showFunctions && d.functions ? `
    <div class="pm-section">
      <div class="pm-label">Funciones e Indicaciones</div>
      <div class="pm-functions">
        ${(d.functions||[]).map(f=>`
          <div class="pm-fn" style="border-left-color:${elemColor}">
            <h5>${f.title}</h5>
            <p>${f.text}</p>
          </div>`).join('')}
      </div>
    </div>` : ''}
  `;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  modal.scrollTop = 0;
  document.getElementById('pointModalContent').scrollTop = 0;
  document.body.style.overflow = 'hidden';
}
function closePointModal(){
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}
modalClose.addEventListener('click', closePointModal);
modal.addEventListener('click', e => { if(e.target === modal) closePointModal(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closePointModal(); });

// Shared handler for card flip, syndrome accordion, and clickable syndrome point pills
function handleCardInteractiveClick(e){
  const flipBtn = e.target.closest('.card-flip-btn');
  if(flipBtn){
    const wrap = flipBtn.closest('.meridian-flip');
    if(wrap){
      const flipped = wrap.classList.toggle('is-flipped');
      const frontBtn = wrap.querySelector('.meridian-front .card-flip-btn');
      if(frontBtn) frontBtn.setAttribute('aria-pressed', flipped ? 'true' : 'false');
    }
    return true;
  }
  const synToggle = e.target.closest('.syn-toggle');
  if(synToggle){
    const item = synToggle.closest('.syn-item');
    const list = synToggle.closest('.syn-list');
    if(item && list){
      const willOpen = !item.classList.contains('open');
      list.querySelectorAll('.syn-item').forEach(el => {
        el.classList.remove('open');
        const btn = el.querySelector('.syn-toggle');
        if(btn) btn.setAttribute('aria-expanded', 'false');
      });
      if(willOpen){
        item.classList.add('open');
        synToggle.setAttribute('aria-expanded', 'true');
        requestAnimationFrame(() => item.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
      }
    }
    return true;
  }
  const tabBtn = e.target.closest('.ev-tab[data-region]');
  if(tabBtn){
    const card = tabBtn.closest('.ev-card');
    if(card){
      const regId = tabBtn.getAttribute('data-region');
      card.querySelectorAll('.ev-tab').forEach(b => {
        const active = b === tabBtn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      card.querySelectorAll('.ev-panel').forEach(p => {
        p.classList.toggle('active', p.getAttribute('data-region-panel') === regId);
      });
    }
    return true;
  }
  const evPt = e.target.closest('.ev-lbl.clickable[data-point], .ev-orb.clickable[data-point], .ev-key-chip.clickable[data-point]');
  if(evPt){
    const code = evPt.getAttribute('data-point');
    if(code && typeof openPointModal === 'function') openPointModal(code, 'complete');
    return true;
  }
  const synPt = e.target.closest('.syn-pt.clickable[data-point]');
  if(synPt){
    const code = synPt.getAttribute('data-point');
    const mode = synPt.getAttribute('data-ev-mode') || 'full';
    if(code && typeof openPointModal === 'function') openPointModal(code, mode);
    return true;
  }
  return false;
}

// Delegate clicks on shu dots / list rows / card flip / syndromes
document.getElementById('meridians').addEventListener('click', e => {
  if (handleCardInteractiveClick(e)) return;
  const sphere = e.target.closest('g.clickable');
  if (sphere) {
    const code = sphere.getAttribute('data-point');
    if(code) openPointModal(code, 'full');
    return;
  }
  // Code (P-11, IG-4, etc.) → location-rich modal
  const codeEl = e.target.closest('.val.shu-row.clickable');
  if (codeEl) {
    const code = codeEl.getAttribute('data-point');
    if(code) openPointModal(code, 'location-rich');
    return;
  }
  // Chinese name / pinyin → name-only modal
  const nameEl = e.target.closest('.lbl.shu-row.clickable');
  if (nameEl) {
    const code = nameEl.getAttribute('data-point');
    if(code) openPointModal(code, 'name-only');
  }
});

/* ===== command table cells → full modal (location + functions) ===== */
(function(){
  const details = window.POINT_DETAILS || {};
  const table = document.getElementById('commands-table');
  if(table){
    table.querySelectorAll('tbody tr:not(.hour-row) td').forEach(td => {
      const resolved = resolvePointCode(td.textContent.trim());
      if(resolved){
        td.classList.add('cmd-clickable');
        td.setAttribute('data-point', resolved);
      }
    });
    table.addEventListener('click', e => {
      const td = e.target.closest('td.cmd-clickable');
      if(td){ openPointModal(td.getAttribute('data-point'), 'full'); }
    });
  }
  document.querySelectorAll('.extra-tables table.simple td:last-child').forEach(td => {
    const resolved = resolvePointCode(td.textContent.trim());
    if(resolved){
      td.classList.add('cmd-clickable');
      td.setAttribute('data-point', resolved);
      td.addEventListener('click', () => openPointModal(resolved, /^Ren-|^Du-/i.test(resolved) ? 'complete' : 'full'));
    }
  });
})();

/* ===================== MOBILE APP ===================== */
(function(){
  // Command points per meridian (matches the desktop table rows)
  const COMMANDS = {
    P:  {xi:'P-6',  luo:'P-7',  yuan:'P-9',  mu:'P-1',    shu:'V-13'},
    IG: {xi:'IG-7', luo:'IG-6', yuan:'IG-4', mu:'E-25',   shu:'V-25'},
    E:  {xi:'E-34', luo:'E-40', yuan:'E-42', mu:'Ren-12', shu:'V-21'},
    B:  {xi:'B-8',  luo:'B-4',  yuan:'B-3',  mu:'H-13',   shu:'V-20'},
    C:  {xi:'C-6',  luo:'C-5',  yuan:'C-7',  mu:'Ren-14', shu:'V-15'},
    ID: {xi:'ID-6', luo:'ID-7', yuan:'ID-4', mu:'Ren-4',  shu:'V-27'},
    V:  {xi:'V-63', luo:'V-58', yuan:'V-64', mu:'Ren-3',  shu:'V-28'},
    R:  {xi:'R-5',  luo:'R-4',  yuan:'R-3',  mu:'VB-25',  shu:'V-23'},
    Pc: {xi:'Pc-4', luo:'Pc-6', yuan:'Pc-7', mu:'Ren-17', shu:'V-14'},
    SJ: {xi:'SJ-7', luo:'SJ-5', yuan:'SJ-4', mu:'Ren-5',  shu:'V-22'},
    VB: {xi:'VB-36',luo:'VB-37',yuan:'VB-40',mu:'VB-24',  shu:'V-19'},
    H:  {xi:'H-6',  luo:'H-5',  yuan:'H-3',  mu:'H-14',   shu:'V-18'},
  };
  const CMD_META = [
    {key:'xi',   label:'XI',   desc:'hendidura',    ch:'郄'},
    {key:'luo',  label:'LUO',  desc:'paso',         ch:'络'},
    {key:'yuan', label:'YUAN', desc:'fuente',       ch:'原'},
    {key:'mu',   label:'MU',   desc:'alarma',       ch:'募'},
    {key:'shu',  label:'SHU',  desc:'asentimiento', ch:'俞'},
  ];
  const SHU_CH = {
    'Jing-Pozo':'井', 'Ying-Manantial':'荥', 'Shu-Arroyo':'输', 'Jing-Río':'经', 'He-Mar':'合'
  };

  const orbit      = document.getElementById('maOrbit');
  const stage      = document.getElementById('maStage');
  const silWrap    = document.getElementById('maSilhouette');
  const extraCrown = document.getElementById('maExtraCrown');
  const app        = document.getElementById('mobileApp');
  const detail     = document.getElementById('maDetail');
  const hud        = document.getElementById('maActiveHud');
  const ambGlow    = document.getElementById('maAmbientGlow');
  const starCanvas = document.getElementById('maStarfield');
  const nameEl     = document.getElementById('maActiveName');
  const orgEl      = document.getElementById('maActiveOrg');
  const pillEl     = document.getElementById('maActivePill');
  const enterBtn   = document.getElementById('maEnterBtn');
  const prevBtn    = document.getElementById('maPrevBtn');
  const nextBtn    = document.getElementById('maNextBtn');
  const dotsWrap   = document.getElementById('maDots');
  const ellIn      = document.getElementById('maOrbitEllipse');
  const ellOut     = document.getElementById('maOrbitEllipseOuter');
  if(!orbit || !stage || !app || !detail) return;

  /* ---------- Realistic cosmic nebula human body + aligned constellation overlay ---------- */
  const COSMIC_BODY_HTML = `
    <img class="cosmic-body-img" src="assets/img/cosmic-body.png" alt="">
    <svg class="cosmic-body-overlay" viewBox="0 0 600 956" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <filter id="cbSoft" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="4.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <!-- central golden meridian axis & harmonic rings -->
      <g stroke="#f0cf8c" stroke-opacity="0.60" stroke-width="1.35">
        <line x1="300" y1="34" x2="300" y2="545"/>
        <!-- delicate arm star filaments -->
        <path d="M300 212 L210 212 L178 305 L152 352 L99 412 L60 444" stroke-opacity="0.45" stroke-dasharray="4 7"/>
        <path d="M300 212 L391 212 L423 305 L449 352 L502 412 L541 444" stroke-opacity="0.45" stroke-dasharray="4 7"/>
        <!-- delicate leg star filaments -->
        <path d="M300 462 L258 520 L261 615 L263 688 L264 765 L273 868 L271 922" stroke-opacity="0.42" stroke-dasharray="4 7"/>
        <path d="M300 462 L343 520 L340 615 L338 688 L337 765 L328 868 L330 922" stroke-opacity="0.42" stroke-dasharray="4 7"/>
        <!-- subtle sacred diamond around chest & solar plexus -->
        <path d="M300 212 L348 272 L300 365 L252 272 Z" stroke-opacity="0.34"/>
        <!-- harmonic energy rings -->
        <circle cx="300" cy="272" r="24" stroke-opacity="0.32" stroke-dasharray="3 6"/>
        <circle cx="300" cy="462" r="36" stroke-opacity="0.40" stroke-dasharray="4 6"/>
        <circle cx="300" cy="462" r="18" stroke-opacity="0.62"/>
      </g>

      <!-- glowing primary energy nodes -->
      <g filter="url(#cbSoft)">
        <circle cx="300" cy="34"  r="3.8" fill="#fff4d6"/>
        <circle cx="300" cy="78"  r="4.4" fill="#ffe7ad"/>
        <circle cx="300" cy="178" r="3.8" fill="#d8e8ff"/>
        <circle cx="300" cy="272" r="5.6" fill="#fff6df"/>
        <circle cx="300" cy="365" r="4.6" fill="#ffd98a"/>
        <circle cx="300" cy="462" r="7.8" fill="#ffe9b0"/>
      </g>

      <!-- fine constellation star dots along joints & limbs -->
      <g fill="#f0f5ff" opacity="0.82">
        <circle cx="210" cy="212" r="2.8"/>
        <circle cx="391" cy="212" r="2.8"/>
        <circle cx="178" cy="305" r="2.2"/>
        <circle cx="423" cy="305" r="2.2"/>
        <circle cx="152" cy="352" r="2.5"/>
        <circle cx="449" cy="352" r="2.5"/>
        <circle cx="99"  cy="412" r="2.2"/>
        <circle cx="502" cy="412" r="2.2"/>
        <circle cx="60"  cy="444" r="2.6"/>
        <circle cx="541" cy="444" r="2.6"/>
        <circle cx="252" cy="272" r="2.0"/>
        <circle cx="348" cy="272" r="2.0"/>
        <circle cx="258" cy="520" r="2.5"/>
        <circle cx="343" cy="520" r="2.5"/>
        <circle cx="261" cy="615" r="2.2"/>
        <circle cx="340" cy="615" r="2.2"/>
        <circle cx="263" cy="688" r="2.8"/>
        <circle cx="338" cy="688" r="2.8"/>
        <circle cx="264" cy="765" r="2.2"/>
        <circle cx="337" cy="765" r="2.2"/>
        <circle cx="273" cy="868" r="2.5"/>
        <circle cx="328" cy="868" r="2.5"/>
        <circle cx="271" cy="922" r="2.2"/>
        <circle cx="330" cy="922" r="2.2"/>
      </g>
    </svg>`;
  if(silWrap) silWrap.innerHTML = COSMIC_BODY_HTML;

  /* ---------- Five-Element Cosmic Orb Palettes ---------- */
  const PLANET_PALETTE = {
    Madera: {
      yin:  { hi:'#6fd29a', mid:'#2c6e4b', deep:'#0d291b', rim:'#9ef0bd', glow:'rgba(68,180,118,0.55)', glowSoft:'rgba(68,180,118,0.22)', accent:'#78d89f', btnA:'rgba(47,122,79,0.55)', btnB:'rgba(20,62,38,0.72)' },
      yang: { hi:'#94f0b4', mid:'#34915d', deep:'#123823', rim:'#bfffd4', glow:'rgba(92,216,142,0.58)', glowSoft:'rgba(92,216,142,0.24)', accent:'#94e8b4', btnA:'rgba(56,148,96,0.55)', btnB:'rgba(22,74,46,0.72)' },
    },
    Fuego: {
      yin:  { hi:'#ff8e78', mid:'#a82b24', deep:'#3d0b0c', rim:'#ffb8a8', glow:'rgba(224,78,66,0.58)', glowSoft:'rgba(224,78,66,0.24)', accent:'#ff9482', btnA:'rgba(168,49,42,0.62)', btnB:'rgba(82,18,16,0.76)' },
      yang: { hi:'#ffaa80', mid:'#cc3b28', deep:'#4c100a', rim:'#ffd0b2', glow:'rgba(244,98,64,0.62)', glowSoft:'rgba(244,98,64,0.25)', accent:'#ffa87d', btnA:'rgba(198,62,42,0.62)', btnB:'rgba(94,22,14,0.76)' },
    },
    Tierra: {
      yin:  { hi:'#f7d683', mid:'#9e6d20', deep:'#3a2204', rim:'#ffebb3', glow:'rgba(218,162,62,0.56)', glowSoft:'rgba(218,162,62,0.22)', accent:'#f2cb72', btnA:'rgba(168,122,42,0.60)', btnB:'rgba(76,50,12,0.74)' },
      yang: { hi:'#ffe498', mid:'#c48a28', deep:'#462a06', rim:'#fff2cc', glow:'rgba(242,188,76,0.62)', glowSoft:'rgba(242,188,76,0.26)', accent:'#ffd97d', btnA:'rgba(196,142,46,0.60)', btnB:'rgba(88,58,14,0.74)' },
    },
    Metal: {
      yin:  { hi:'#eef2f8', mid:'#787e88', deep:'#282b33', rim:'#ffffff', glow:'rgba(202,212,232,0.52)', glowSoft:'rgba(202,212,232,0.22)', accent:'#dde4f0', btnA:'rgba(122,130,144,0.52)', btnB:'rgba(48,54,68,0.74)' },
      yang: { hi:'#ffffff', mid:'#9ba2ae', deep:'#383e4a', rim:'#ffffff', glow:'rgba(224,232,248,0.58)', glowSoft:'rgba(224,232,248,0.25)', accent:'#f0f4ff', btnA:'rgba(150,158,174,0.52)', btnB:'rgba(62,68,84,0.74)' },
    },
    Agua: {
      yin:  { hi:'#7cb6ff', mid:'#22477f', deep:'#09142c', rim:'#b4d6ff', glow:'rgba(74,140,235,0.58)', glowSoft:'rgba(74,140,235,0.24)', accent:'#88c0ff', btnA:'rgba(42,88,158,0.60)', btnB:'rgba(14,32,68,0.76)' },
      yang: { hi:'#94ccff', mid:'#2b64a8', deep:'#0b1c3a', rim:'#cce6ff', glow:'rgba(98,172,255,0.62)', glowSoft:'rgba(98,172,255,0.25)', accent:'#9ad2ff', btnA:'rgba(52,112,184,0.60)', btnB:'rgba(18,44,86,0.76)' },
    },
  };

  function getPalette(m){
    const el = PLANET_PALETTE[m.elem] || PLANET_PALETTE.Metal;
    return m.polarity === 'yang' ? el.yang : el.yin;
  }

  const ORB_LABEL = {
    P:  { lines: ['Pulmón'],               size: 22   },
    IG: { lines: ['Intestino', 'Grueso'],  size: 17.5 },
    E:  { lines: ['Estómago'],             size: 19   },
    B:  { lines: ['Bazo'],                 size: 24   },
    C:  { lines: ['Corazón'],              size: 20.5 },
    ID: { lines: ['Intestino', 'Delgado'], size: 17.5 },
    V:  { lines: ['Vejiga'],               size: 22.5 },
    R:  { lines: ['Riñón'],                size: 23.5 },
    Pc: { lines: ['Pericardio'],           size: 17.5 },
    SJ: { lines: ['San Jiao'],             size: 19.5 },
    VB: { lines: ['Vesícula', 'Biliar'],   size: 18.5 },
    H:  { lines: ['Hígado'],               size: 22   },
  };

  function planetOrbSVG(m){
    const p = getPalette(m);
    const id = 'pl-' + m.code;
    const cfg = ORB_LABEL[m.code] || { lines: [m.name], size: 19 };
    const textAttrs = `text-anchor="middle" font-family="Noto Serif, serif" font-size="${cfg.size}" font-weight="700" fill="#fffaf0" stroke="${p.deep}" stroke-opacity="0.62" stroke-width="2.6" stroke-linejoin="round" paint-order="stroke" style="filter:drop-shadow(0 2px 5px rgba(0,0,0,0.6))"`;
    const labelSVG = cfg.lines.length === 2
      ? `<text x="70" ${textAttrs}><tspan x="70" y="66">${cfg.lines[0]}</tspan><tspan x="70" y="86">${cfg.lines[1]}</tspan></text>`
      : `<text x="70" y="${(70 + cfg.size * 0.34).toFixed(1)}" ${textAttrs}>${cfg.lines[0]}</text>`;
    return `<svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="${id}-bg" cx="34%" cy="28%" r="74%">
          <stop offset="0%" stop-color="${p.hi}"/>
          <stop offset="44%" stop-color="${p.mid}"/>
          <stop offset="86%" stop-color="${p.deep}"/>
          <stop offset="100%" stop-color="${p.rim}" stop-opacity="0.72"/>
        </radialGradient>
        <radialGradient id="${id}-neb" cx="68%" cy="72%" r="54%">
          <stop offset="0%" stop-color="${p.hi}" stop-opacity="0.30"/>
          <stop offset="100%" stop-color="${p.deep}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${id}-spec" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.78"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </linearGradient>
        <clipPath id="${id}-clip"><circle cx="70" cy="70" r="66"/></clipPath>
      </defs>
      <g clip-path="url(#${id}-clip)">
        <circle cx="70" cy="70" r="66" fill="url(#${id}-bg)"/>
        <circle cx="70" cy="70" r="66" fill="url(#${id}-neb)"/>
        <!-- subtle internal Yin-Yang cosmic swirl -->
        <g opacity="0.16" fill="${p.rim}">
          <path d="M70,12 A29,29 0 0,1 70,70 A29,29 0 0,0 70,128 A58,58 0 0,1 70,12 Z"/>
        </g>
        <!-- delicate planetary latitude arc -->
        <ellipse cx="70" cy="74" rx="64" ry="18" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1" transform="rotate(-14 70 70)"/>
        <!-- subtle inner star dust -->
        <circle cx="38" cy="86" r="1.4" fill="#fff" opacity="0.65"/>
        <circle cx="102" cy="48" r="1.2" fill="#fff" opacity="0.58"/>
        <circle cx="92" cy="96" r="1.6" fill="#fff" opacity="0.45"/>
        <!-- glossy glass highlight crescent -->
        <ellipse cx="48" cy="36" rx="22" ry="11" fill="url(#${id}-spec)" transform="rotate(-32 48 36)"/>
        <circle cx="31" cy="52" r="4.2" fill="#fff" opacity="0.46"/>
      </g>
      <!-- centered Spanish meridian name -->
      ${labelSVG}
      <!-- subtle rim ring -->
      <circle cx="70" cy="70" r="65.5" fill="none" stroke="${p.rim}" stroke-opacity="0.42" stroke-width="1.2"/>
    </svg>`;
  }

  /* ---------- Build 2 upper crown celestial spheres (Ren Mai & Du Mai) ---------- */
  function extraOrbSVG(v){
    const p = v.orbPalette;
    const id = 'ex-' + v.code;
    return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="${id}-bg" cx="34%" cy="28%" r="74%">
          <stop offset="0%" stop-color="${p.hi}"/>
          <stop offset="46%" stop-color="${p.mid}"/>
          <stop offset="88%" stop-color="${p.deep}"/>
          <stop offset="100%" stop-color="${p.rim}" stop-opacity="0.82"/>
        </radialGradient>
        <linearGradient id="${id}-spec" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.82"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </linearGradient>
        <clipPath id="${id}-clip"><circle cx="60" cy="60" r="56"/></clipPath>
      </defs>
      <g clip-path="url(#${id}-clip)">
        <circle cx="60" cy="60" r="56" fill="url(#${id}-bg)"/>
        <ellipse cx="60" cy="64" rx="54" ry="15" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1" transform="rotate(-14 60 60)"/>
        <circle cx="34" cy="78" r="1.3" fill="#fff" opacity="0.65"/>
        <circle cx="88" cy="40" r="1.2" fill="#fff" opacity="0.62"/>
        <ellipse cx="42" cy="30" rx="18" ry="9" fill="url(#${id}-spec)" transform="rotate(-32 42 30)"/>
      </g>
      <text x="60" y="56" text-anchor="middle" font-family="Noto Serif, serif" font-size="19" font-weight="700" fill="#fffaf0" stroke="${p.deep}" stroke-opacity="0.65" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke">${v.code === 'Ren' ? 'Ren' : 'Du'}</text>
      <text x="60" y="75" text-anchor="middle" font-family="Noto Serif, serif" font-size="15.5" font-weight="700" fill="#fffaf0" stroke="${p.deep}" stroke-opacity="0.65" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke">Mai</text>
      <circle cx="60" cy="60" r="55.5" fill="none" stroke="${p.rim}" stroke-opacity="0.58" stroke-width="1.3"/>
      <circle cx="60" cy="60" r="52.5" fill="none" stroke="${p.hi}" stroke-opacity="0.28" stroke-width="0.7" stroke-dasharray="3 4"/>
    </svg>`;
  }

  if(extraCrown && window.EXTRAORDINARY_VESSELS){
    const renV = window.EXTRAORDINARY_VESSELS.Ren;
    const duV  = window.EXTRAORDINARY_VESSELS.Du;
    if(renV && duV){
      extraCrown.innerHTML = `
        <svg class="ma-crown-arc" viewBox="0 0 360 76" preserveAspectRatio="none" aria-hidden="true">
          <path d="M58 46 Q180 -6 302 46" fill="none" stroke="rgba(230,190,120,0.34)" stroke-width="1.2" stroke-dasharray="4 6"/>
        </svg>
        <button type="button" class="ma-extra-orb is-ren" data-extra="Ren" aria-label="Abrir Ren Mai (${renV.count} puntos)" style="--orb-glow:${renV.orbPalette.glow};--orb-glow-soft:${renV.orbPalette.glowSoft};">
          <div class="sphere">${extraOrbSVG(renV)}</div>
          <span class="ex-lbl">${renV.chinese} · ${renV.count}</span>
        </button>
        <button type="button" class="ma-extra-orb is-du" data-extra="Du" aria-label="Abrir Du Mai (${duV.count} puntos)" style="--orb-glow:${duV.orbPalette.glow};--orb-glow-soft:${duV.orbPalette.glowSoft};">
          <div class="sphere">${extraOrbSVG(duV)}</div>
          <span class="ex-lbl">${duV.chinese} · ${duV.count}</span>
        </button>`;
      extraCrown.addEventListener('click', e => {
        const btn = e.target.closest('.ma-extra-orb[data-extra]');
        if(btn){
          e.stopPropagation();
          openExtraVessel(btn.getAttribute('data-extra'));
        }
      });
    }
  }

  /* ---------- Build 12 orbital spheres & dots ---------- */
  const N = meridians.length;
  const STEP = (Math.PI * 2) / N;

  orbit.innerHTML = meridians.map((m, i) => {
    const p = getPalette(m);
    return `<button type="button" class="ma-orb" data-idx="${i}" data-code="${m.code}" aria-label="${m.name}" style="--orb-glow:${p.glow};--orb-glow-soft:${p.glowSoft};">
      <div class="sphere">${planetOrbSVG(m)}</div>
      <span class="orb-code">${m.code}</span>
    </button>`;
  }).join('');

  if(dotsWrap){
    dotsWrap.innerHTML = meridians.map((m, i) =>
      `<button type="button" class="ma-dot" data-idx="${i}" aria-label="Ir a ${m.name}"></button>`
    ).join('');
  }

  const orbEls = Array.from(orbit.querySelectorAll('.ma-orb'));
  const dotEls = dotsWrap ? Array.from(dotsWrap.querySelectorAll('.ma-dot')) : [];

  /* ---------- 3D elliptical orbital physics ---------- */
  let currentAngle = 0; // start with Pulmón front (index 0)
  let targetAngle  = 0;
  let activeIdx    = 0;
  let isDragging   = false;
  let dragStartX   = 0;
  let dragStartAng = 0;
  let lastX        = 0;
  let lastTime     = 0;
  let velocity     = 0; // radians / ms
  let totalDragPx  = 0;
  let wheelTimer   = null;
  let orbitRaf     = null;

  function mod(n, m){ return ((n % m) + m) % m; }

  function updateHUD(idx){
    const m = meridians[idx];
    const p = getPalette(m);
    const pol = m.polarity === 'yin' ? 'Yin' : 'Yang';
    if(nameEl) nameEl.textContent = m.name;
    if(orgEl)  orgEl.textContent  = m.org;
    if(pillEl) pillEl.textContent = `${m.elem} ${pol} · ${m.hour} h`;
    if(app){
      app.style.setProperty('--active-accent', p.accent);
      app.style.setProperty('--active-glow', p.glow);
      app.style.setProperty('--active-glow-soft', p.glowSoft);
      app.style.setProperty('--active-btn-a', p.btnA);
      app.style.setProperty('--active-btn-b', p.btnB);
    }
    if(ambGlow){
      ambGlow.style.setProperty('--active-glow', p.glow);
    }
    orbEls.forEach((el, i) => el.classList.toggle('is-front', i === idx));
    dotEls.forEach((el, i) => el.classList.toggle('active', i === idx));
  }

  function renderOrbit(){
    const rect = stage.getBoundingClientRect();
    const w = rect.width || window.innerWidth;
    const h = rect.height || 420;
    const isPhone = w < 520;
    const rx = Math.min(w * (isPhone ? 0.42 : 0.42), 295);
    const ry = Math.min(h * 0.145, 62);
    const yCenter = isPhone ? 14 : 16;

    // Keep SVG orbit ellipse aligned with dynamic rx/ry
    if(ellIn && ellOut){
      const sx = (rx / w) * 600;
      const sy = (ry / h) * 420;
      const cy = 210 + (yCenter / h) * 420;
      ellIn.setAttribute('cy', cy.toFixed(1));
      ellIn.setAttribute('rx', sx.toFixed(1));
      ellIn.setAttribute('ry', sy.toFixed(1));
      ellOut.setAttribute('cy', cy.toFixed(1));
      ellOut.setAttribute('rx', (sx * 1.08).toFixed(1));
      ellOut.setAttribute('ry', (sy * 1.12).toFixed(1));
    }

    for(let i = 0; i < N; i++){
      const a = currentAngle - i * STEP;
      const x = rx * Math.sin(a);
      const depth = Math.cos(a); // +1 front, -1 back
      const y = ry * depth + yCenter;
      const depth01 = (depth + 1) * 0.5;
      const scale = 0.33 + 0.67 * Math.pow(depth01, 1.52);
      const opacity = 0.28 + 0.72 * Math.pow(depth01, 1.15);
      const brightness = 0.52 + 0.56 * depth01;
      // Strictly behind cosmic body (z-index: 10) when depth < 0, strictly in front when depth >= 0
      const z = depth >= 0 ? Math.round(12 + depth * 18) : Math.round(1 + (depth + 1) * 8);

      const el = orbEls[i];
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(z);
      el.style.filter = `brightness(${brightness.toFixed(2)})`;
      const codeLbl = el.querySelector('.orb-code');
      if(codeLbl){
        codeLbl.style.opacity = (i === activeIdx || depth < 0.15) ? '0' : (depth01 * 0.9).toFixed(2);
      }
    }

    const nearest = mod(Math.round(currentAngle / STEP), N);
    if(nearest !== activeIdx){
      activeIdx = nearest;
      updateHUD(activeIdx);
    }
  }

  function stepAnimation(){
    orbitRaf = null;
    if(!isDragging){
      const diff = targetAngle - currentAngle;
      if(Math.abs(diff) > 0.0008){
        currentAngle += diff * 0.14;
        renderOrbit();
        orbitRaf = requestAnimationFrame(stepAnimation);
        return;
      }
      currentAngle = targetAngle;
    }
    renderOrbit();
  }

  function kickAnim(){
    if(!orbitRaf) orbitRaf = requestAnimationFrame(stepAnimation);
  }

  function goToIndex(idx){
    const curFloat = currentAngle / STEP;
    const curMod = mod(Math.round(curFloat), N);
    let delta = idx - curMod;
    if(delta > N / 2) delta -= N;
    if(delta < -N / 2) delta += N;
    targetAngle = (Math.round(curFloat) + delta) * STEP;
    kickAnim();
  }

  function stepBy(delta){
    const base = Math.round(targetAngle / STEP);
    targetAngle = (base + delta) * STEP;
    kickAnim();
  }

  // Pointer drag-to-orbit on stage
  stage.addEventListener('pointerdown', e => {
    if(app.classList.contains('detail')) return;
    if(e.target.closest('.ma-extra-crown')) return;
    isDragging = true;
    totalDragPx = 0;
    velocity = 0;
    dragStartX = e.clientX;
    lastX = e.clientX;
    lastTime = performance.now();
    dragStartAng = currentAngle;
    stage.classList.add('dragging');
  });

  window.addEventListener('pointermove', e => {
    if(!isDragging) return;
    const dx = e.clientX - dragStartX;
    totalDragPx = Math.max(totalDragPx, Math.abs(dx));
    const rect = stage.getBoundingClientRect();
    const rx = Math.max(120, Math.min(rect.width * 0.39, 260));
    const now = performance.now();
    const dt = Math.max(1, now - lastTime);
    const stepRad = (e.clientX - lastX) / rx;
    velocity = stepRad / dt;
    lastX = e.clientX;
    lastTime = now;
    currentAngle = dragStartAng + dx / rx;
    targetAngle = currentAngle;
    renderOrbit();
  });

  function endDrag(){
    if(!isDragging) return;
    isDragging = false;
    stage.classList.remove('dragging');
    // Apply flick momentum before snapping to nearest meridian
    const projected = currentAngle + Math.max(-1.6, Math.min(1.6, velocity * 260));
    targetAngle = Math.round(projected / STEP) * STEP;
    kickAnim();
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  // Horizontal wheel / trackpad gesture support
  stage.addEventListener('wheel', e => {
    if(app.classList.contains('detail')) return;
    const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if(Math.abs(raw) < 1) return;
    e.preventDefault();
    currentAngle -= raw * 0.0022;
    targetAngle = currentAngle;
    renderOrbit();
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => {
      targetAngle = Math.round(currentAngle / STEP) * STEP;
      kickAnim();
    }, 110);
  }, { passive: false });

  // Click sphere: front opens channel, others spin smoothly to front
  orbit.addEventListener('click', e => {
    if(totalDragPx > 10) return;
    const orb = e.target.closest('.ma-orb');
    if(!orb) return;
    const idx = parseInt(orb.getAttribute('data-idx'), 10);
    if(idx === activeIdx){
      openOrgan(orb.getAttribute('data-code'));
    } else {
      goToIndex(idx);
    }
  });

  if(enterBtn) enterBtn.addEventListener('click', () => openOrgan(meridians[activeIdx].code));
  if(prevBtn)  prevBtn.addEventListener('click',  () => stepBy(-1));
  if(nextBtn)  nextBtn.addEventListener('click',  () => stepBy(1));
  if(dotsWrap) dotsWrap.addEventListener('click', e => {
    const dot = e.target.closest('.ma-dot');
    if(dot) goToIndex(parseInt(dot.getAttribute('data-idx'), 10));
  });

  window.addEventListener('resize', () => {
    if(!app.classList.contains('detail')) renderOrbit();
  });

  /* ---------- Twinkling cosmic starfield canvas ---------- */
  (function initStarfield(){
    if(!starCanvas) return;
    const ctx = starCanvas.getContext('2d');
    if(!ctx) return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let sw = 0, sh = 0, stars = [];

    function seedStars(){
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sw = window.innerWidth;
      sh = window.innerHeight;
      starCanvas.width  = Math.round(sw * dpr);
      starCanvas.height = Math.round(sh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(165, Math.max(90, Math.round((sw * sh) / 5200)));
      stars = Array.from({ length: count }, (_, idx) => {
        const tint = idx % 7 === 0 ? '#ffe7b3' : (idx % 5 === 0 ? '#b7d4ff' : '#ffffff');
        return {
          x: Math.random() * sw,
          y: Math.random() * sh,
          r: 0.45 + Math.pow(Math.random(), 2.2) * 1.65,
          a: 0.25 + Math.random() * 0.68,
          phase: Math.random() * Math.PI * 2,
          speed: 0.5 + Math.random() * 1.5,
          tint,
        };
      });
    }

    function drawFrame(ts){
      const mobileVisible = window.innerWidth <= 900 && !app.classList.contains('detail');
      if(mobileVisible){
        ctx.clearRect(0, 0, sw, sh);
        const t = (ts || 0) * 0.001;
        for(const s of stars){
          const alpha = reduced ? s.a : s.a * (0.62 + 0.38 * Math.sin(t * s.speed + s.phase));
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.tint;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      if(!reduced) requestAnimationFrame(drawFrame);
    }

    seedStars();
    drawFrame(0);
    window.addEventListener('resize', () => { seedStars(); if(reduced) drawFrame(0); });
  })();

  // Initial HUD & orbital layout
  updateHUD(0);
  renderOrbit();
  requestAnimationFrame(renderOrbit);

  function rowHTML(point, glyph, bg, title, sub){
    if(!point) return '';
    return `<button class="ma-row" data-point="${point}">
      <span class="lead" style="background:${bg}">${glyph}</span>
      <span class="lbl"><span class="a">${title}</span><span class="b">${sub}</span></span>
      <span class="pt">${point}</span><span class="chev">›</span>
    </button>`;
  }

  function detailHTML(m){
    const idx  = meridians.findIndex(x => x.code === m.code);
    const prev = meridians[mod(idx - 1, N)];
    const next = meridians[mod(idx + 1, N)];
    const cmd = COMMANDS[m.code] || {};
    const cmdRows = CMD_META
      .map(cm => rowHTML(cmd[cm.key], cm.ch, 'var(--cinnabar)', cm.label, cm.desc))
      .join('');
    return `
      <nav class="ma-detail-nav" aria-label="Navegación entre meridianos">
        <button type="button" class="ma-nav-ch prev" data-nav-code="${prev.code}" aria-label="Ir a ${prev.name}">
          <span class="arr" aria-hidden="true">‹</span>
          <span class="ch-dot" style="background:${ELEM_COLOR[prev.elem]||'#221b14'}"></span>
          <span class="ch-lbl">${prev.name}</span>
        </button>
        <button type="button" class="ma-back" id="maBack" aria-label="Volver a todos los meridianos">Meridianos</button>
        <button type="button" class="ma-nav-ch next" data-nav-code="${next.code}" aria-label="Ir a ${next.name}">
          <span class="ch-lbl">${next.name}</span>
          <span class="ch-dot" style="background:${ELEM_COLOR[next.elem]||'#221b14'}"></span>
          <span class="arr" aria-hidden="true">›</span>
        </button>
      </nav>
      <div class="ma-card-wrap">${buildMeridianCard(m, m.code + '-ma')}</div>
      <div class="ma-sec">
        <div class="ma-sec-h"><span class="t">Puntos Comando<small>命令穴</small></span><span class="ln"></span></div>
        ${cmdRows}
      </div>
      <p class="ma-note">Toca una esfera, un nombre o un punto para ver su detalle.</p>
    `;
  }

  function openOrgan(code){
    const idx = meridians.findIndex(x => x.code === code);
    if(idx < 0) return;
    const m = meridians[idx];
    activeIdx = idx;
    currentAngle = idx * STEP;
    targetAngle = currentAngle;
    updateHUD(activeIdx);
    detail.innerHTML = detailHTML(m);
    app.classList.add('detail');
    window.scrollTo(0, 0);
  }
  function openExtraVessel(code){
    const v = (window.EXTRAORDINARY_VESSELS || {})[code];
    if(!v) return;
    const other = code === 'Ren' ? (window.EXTRAORDINARY_VESSELS || {}).Du : (window.EXTRAORDINARY_VESSELS || {}).Ren;
    if(app){
      app.style.setProperty('--active-accent', v.orbPalette.hi);
      app.style.setProperty('--active-glow', v.orbPalette.glow);
      app.style.setProperty('--active-glow-soft', v.orbPalette.glowSoft);
    }
    const leftNav = (code === 'Du' && other)
      ? `<button type="button" class="ma-nav-ch prev" data-nav-extra="${other.code}" aria-label="Ir a ${other.name}"><span class="arr" aria-hidden="true">‹</span><span class="ch-dot" style="background:${other.accent}"></span><span class="ch-lbl">${other.name}</span></button>`
      : `<span></span>`;
    const rightNav = (code === 'Ren' && other)
      ? `<button type="button" class="ma-nav-ch next" data-nav-extra="${other.code}" aria-label="Ir a ${other.name}"><span class="ch-lbl">${other.name}</span><span class="ch-dot" style="background:${other.accent}"></span><span class="arr" aria-hidden="true">›</span></button>`
      : `<span></span>`;
    detail.innerHTML = `
      <nav class="ma-detail-nav" aria-label="Navegación de vasos extraordinarios">
        ${leftNav}
        <button type="button" class="ma-back" id="maBack" aria-label="Volver a todos los meridianos">Meridianos</button>
        ${rightNav}
      </nav>
      <div class="ma-card-wrap">${buildExtraVesselCard(v, v.code + '-ma')}</div>
      <p class="ma-note">Explora por región anatómica o pulsa «Todos» · Toca cualquier punto para ver su ficha completa.</p>
    `;
    app.classList.add('detail');
    window.scrollTo(0, 0);
  }
  function closeOrgan(){
    app.classList.remove('detail');
    window.scrollTo(0, 0);
    requestAnimationFrame(renderOrbit);
  }

  detail.addEventListener('click', e => {
    if(e.target.closest('#maBack')){ closeOrgan(); return; }
    const navExtra = e.target.closest('.ma-nav-ch[data-nav-extra]');
    if(navExtra){ openExtraVessel(navExtra.getAttribute('data-nav-extra')); return; }
    const navBtn = e.target.closest('.ma-nav-ch[data-nav-code]');
    if(navBtn){ openOrgan(navBtn.getAttribute('data-nav-code')); return; }
    if(handleCardInteractiveClick(e)) return;
    if(typeof openPointModal !== 'function') return;
    const sphere = e.target.closest('g.clickable');
    if(sphere && sphere.getAttribute('data-point')){
      openPointModal(sphere.getAttribute('data-point'), sphere.getAttribute('data-ev-mode') || 'full');
      return;
    }
    const valEl = e.target.closest('.val.shu-row.clickable');
    if(valEl){ openPointModal(valEl.getAttribute('data-point'), 'location-rich'); return; }
    const lblEl = e.target.closest('.lbl.shu-row.clickable');
    if(lblEl){ openPointModal(lblEl.getAttribute('data-point'), 'name-only'); return; }
    const row = e.target.closest('.ma-row[data-point]');
    if(row){ openPointModal(row.getAttribute('data-point'), 'full'); }
  });
})();
