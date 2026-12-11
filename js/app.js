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

function buildMeridianCard(m, uid){
  const _c = ELEM_COLOR[m.elem];
  const _borderColor = lightenColor(_c, 0.22);
  return `
    <div class="meridian" style="border:2px solid ${_borderColor};box-shadow:0 0 0 1px ${lightenColor(_borderColor,0.7)} inset;--card-accent:${darkenColor(_c,0.1)};">
      <span class="meridian-tri-tl"></span><span class="meridian-tri-tr"></span><span class="meridian-tri-bl"></span><span class="meridian-tri-br"></span>
      <div class="meridian-head">
        <span class="meridian-name">${m.name}</span>
        <span class="meridian-code">${m.code}</span>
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
          const lblHtml = d.chinese
            ? `<span class="ch-name">${d.chinese}</span><span class="py-name">${d.name||''}</span>`
            : (ROLE_SHORT[s.role]||s.role);
          const cls = hasDetail ? 'shu-row clickable' : 'shu-row';
          const dataAttr = hasDetail ? `data-point="${s.p}"` : '';
          return `
          <span class="lbl ${cls}" ${dataAttr}><span class="swatch" style="background:${ELEM_COLOR[s.el]||'#221b14'}"></span>${lblHtml}</span>
          <span class="val ${cls}" style="color:${ELEM_COLOR[s.el]||'#221b14'}" ${dataAttr}>${s.p}</span>
        `;
        }).join('')}
      </div>
    </div>
  `;
}

document.getElementById('meridians').innerHTML = meridians.map(buildMeridianCard).join('');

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
  const d = (window.POINT_DETAILS||{})[code];
  if(!d) return;
  pmCurrentMode = mode || pmCurrentMode || 'full';
  const series = getMeridianSeries(d.meridian);
  const idx = series.indexOf(code);
  const prevCode = idx > 0 ? series[idx-1] : null;
  const nextCode = idx >= 0 && idx < series.length-1 ? series[idx+1] : null;
  if(modalPrev){ if(prevCode){ modalPrev.removeAttribute('disabled'); modalPrev.onclick = () => openPointModal(prevCode, pmCurrentMode); } else { modalPrev.setAttribute('disabled',''); modalPrev.onclick = null; } }
  if(modalNext){ if(nextCode){ modalNext.removeAttribute('disabled'); modalNext.onclick = () => openPointModal(nextCode, pmCurrentMode); } else { modalNext.setAttribute('disabled',''); modalNext.onclick = null; } }
  const elemColor = ELEM_COLOR[d.element] || 'var(--ink)';
  // Modes:
  //   'full'          (sphere click)  → image + location text + functions  [DEFAULT]
  //   'location-rich' (code click)    → image + clinical key + paso a paso + indicaciones + técnica + combos + nota
  //   'name-only'     (name click)    → origen del nombre only
  mode = mode || 'full';
  const showLocation  = mode === 'full' || mode === 'location-rich';
  const showFunctions = mode === 'full';
  const showRich      = mode === 'location-rich';
  const showNameOrigin = mode === 'name-only';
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

// Delegate clicks on shu dots / list rows
document.getElementById('meridians').addEventListener('click', e => {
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
  if(!table) return;
  table.querySelectorAll('tbody tr:not(.hour-row) td').forEach(td => {
    const code = td.textContent.trim();
    if(details[code]){
      td.classList.add('cmd-clickable');
      td.setAttribute('data-point', code);
    }
  });
  table.addEventListener('click', e => {
    const td = e.target.closest('td.cmd-clickable');
    if(td){ openPointModal(td.getAttribute('data-point'), 'full'); }
  });
})();

// Hint badge over P meridian card
requestAnimationFrame(() => {
  const pCard = document.querySelector('#meridians .meridian:first-child .meridian-head');
  if(pCard && !pCard.querySelector('.pm-hint')){
    const hint = document.createElement('span');
    hint.className = 'pm-hint';
    hint.textContent = 'Click → detalles';
    pCard.appendChild(hint);
  }
});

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

  const orbit = document.getElementById('maOrbit');
  const silWrap = document.getElementById('maSilhouette');
  const app    = document.getElementById('mobileApp');
  const detail = document.getElementById('maDetail');
  if(!orbit || !app || !detail) return;

  const SILHOUETTE = `
    <img src="assets/img/body-silhouette.png" style="width:100%;height:100%;object-fit:contain;display:block" alt="">`;
  silWrap.innerHTML = SILHOUETTE;

  function yinYangSVG(color, polarity){
    const base = polarity === 'yin' ? darkenColor(color, 0.28) : lightenColor(color, 0.22);
    const light = lightenColor(base, 0.62);
    const dark  = darkenColor(base, 0.15);
    return `<svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="48" fill="${light}"/>
      <path d="M50,2 A24,24 0 0,1 50,50 A24,24 0 0,0 50,98 A48,48 0 0,1 50,2 Z" fill="${dark}"/>
      <circle cx="50" cy="26" r="9" fill="${light}"/>
      <circle cx="50" cy="74" r="9" fill="${dark}"/>
      <circle cx="50" cy="50" r="48" fill="none" stroke="${darkenColor(base,0.3)}" stroke-width="2"/>
    </svg>`;
  }

  function orbHTML(m){
    const c = ELEM_COLOR[m.elem];
    const pol = m.polarity === 'yin' ? 'Yin' : 'Yang';
    return `<div class="ma-orb" data-code="${m.code}">
      <span class="nm">${m.name}</span>
      <div class="sphere">${yinYangSVG(c, m.polarity)}</div>
      <span class="ep">${m.elem} ${pol}</span>
    </div>`;
  }

  orbit.innerHTML = meridians.map(orbHTML).join('');

  function rowHTML(point, glyph, bg, title, sub){
    if(!point) return '';
    return `<button class="ma-row" data-point="${point}">
      <span class="lead" style="background:${bg}">${glyph}</span>
      <span class="lbl"><span class="a">${title}</span><span class="b">${sub}</span></span>
      <span class="pt">${point}</span><span class="chev">›</span>
    </button>`;
  }

  function detailHTML(m){
    const cmd = COMMANDS[m.code] || {};
    const cmdRows = CMD_META
      .map(cm => rowHTML(cmd[cm.key], cm.ch, 'var(--cinnabar)', cm.label, cm.desc))
      .join('');
    return `
      <button class="ma-back" id="maBack">‹ Meridianos</button>
      <div class="ma-card-wrap">${buildMeridianCard(m, m.code + '-ma')}</div>
      <div class="ma-sec">
        <div class="ma-sec-h"><span class="t">Puntos Comando<small>命令穴</small></span><span class="ln"></span></div>
        ${cmdRows}
      </div>
      <p class="ma-note">Toca una esfera, un nombre o un punto para ver su detalle.</p>
    `;
  }

  function openOrgan(code){
    const m = meridians.find(x => x.code === code);
    if(!m) return;
    detail.innerHTML = detailHTML(m);
    app.classList.add('detail');
    window.scrollTo(0, 0);
  }
  function closeOrgan(){
    app.classList.remove('detail');
    window.scrollTo(0, 0);
  }

  orbit.addEventListener('click', e => {
    const orb = e.target.closest('.ma-orb');
    if(orb) openOrgan(orb.getAttribute('data-code'));
  });
  detail.addEventListener('click', e => {
    if(e.target.closest('#maBack')){ closeOrgan(); return; }
    if(typeof openPointModal !== 'function') return;
    const sphere = e.target.closest('g.clickable');
    if(sphere && sphere.getAttribute('data-point')){ openPointModal(sphere.getAttribute('data-point'), 'full'); return; }
    const valEl = e.target.closest('.val.shu-row.clickable');
    if(valEl){ openPointModal(valEl.getAttribute('data-point'), 'location-rich'); return; }
    const lblEl = e.target.closest('.lbl.shu-row.clickable');
    if(lblEl){ openPointModal(lblEl.getAttribute('data-point'), 'name-only'); return; }
    const row = e.target.closest('.ma-row[data-point]');
    if(row){ openPointModal(row.getAttribute('data-point'), 'full'); }
  });
})();
