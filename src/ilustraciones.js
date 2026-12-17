// Ilustraciones planas propias de AGAsoft (manual de marca AGA: Navy, Paper, Ink, Sage; lima solo en detalles; oro solo en monedas).
// Los colores salen de variables CSS (--il-*, en style.css), así que cambian solas en modo claro y oscuro.
const V = k => `var(--il-${k})`;
const P = { pa: V('pa'), pa2: V('pa2'), ink: V('ink'), scr: V('scr'), sg: V('sg'), sg2: V('sg2'), li: V('li'), go: V('go'), go2: V('go2'), cl: V('cl'), cl2: V('cl2'), ar: V('ar'), ln: V('ln'), nd: V('nd'), p1: V('p1'), p2: V('p2'), p3: V('p3') };

const NUBE = 'M-118 62H118C158 62 176 34 170 6C164-22 140-36 116-32C112-74 76-98 38-90C14-120-36-122-62-92C-86-102-122-86-126-50C-160-48-178-20-172 10C-166 40-144 62-118 62Z';
const pet = (x, y, r, s, c) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0C18-22 62-26 84-8C60-14 30-10 0 0Z" fill="${c}"/>`;
const svg = (vb, cuerpo, cls) => `<svg class="ilus ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${cuerpo}</svg>`;

const nube = () => `<g transform="translate(400 300)"><path d="${NUBE}" fill="${P.cl2}" transform="translate(10 12)"/><path d="${NUBE}" fill="${P.cl}"/>
 <g fill="none" stroke="${P.ar}" stroke-width="11" stroke-linecap="round"><path d="M-30-24A40 40 0 0 1 34-8"/><path d="M30 34A40 40 0 0 1-34 18"/></g>
 <path d="M44-26L36-2L16-14Z" fill="${P.ar}"/><path d="M-44 36L-36 12L-16 24Z" fill="${P.ar}"/><circle cy="5" r="8" fill="${P.li}"/></g>`;
const laptop = () => `<g transform="translate(150 118) rotate(-10)"><rect width="150" height="100" rx="8" fill="${P.ink}"/><rect x="8" y="8" width="134" height="84" rx="3" fill="${P.scr}"/>
 <rect x="22" y="58" width="16" height="24" fill="${P.sg}"/><rect x="46" y="42" width="16" height="40" fill="${P.pa}"/><rect x="70" y="50" width="16" height="32" fill="${P.sg}"/><rect x="94" y="28" width="16" height="54" fill="${P.li}"/><rect x="118" y="20" width="14" height="62" fill="${P.pa}"/>
 <path d="M-14 100H164L178 122H-28Z" fill="${P.pa2}"/><path d="M-28 122H178V128H-28Z" fill="${P.sg2}"/><rect x="50" y="106" width="50" height="8" rx="2" fill="${P.sg}"/></g>`;
const factura = () => `<g transform="translate(560 70) rotate(9)"><rect x="10" y="10" width="130" height="168" rx="6" fill="${P.pa2}"/><rect width="130" height="168" rx="6" fill="${P.pa}"/>
 <rect x="16" y="18" width="42" height="12" rx="3" fill="${P.ink}"/><rect x="82" y="18" width="32" height="12" rx="3" fill="${P.sg}"/>
 ${[48, 64, 80, 96].map((y, i) => `<rect x="16" y="${y}" width="${i % 2 ? 70 : 84}" height="6" rx="3" fill="${P.pa2}"/><rect x="104" y="${y}" width="10" height="6" rx="3" fill="${P.sg}"/>`).join('')}
 <rect x="16" y="118" width="98" height="2" fill="${P.ink}"/><rect x="66" y="128" width="48" height="10" rx="3" fill="${P.ink}"/>
 <circle cx="34" cy="146" r="16" fill="${P.li}"/><path d="M26 146l6 6 11-12" stroke="${P.ink}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const calculadora = () => `<g transform="translate(70 290) rotate(-14)"><rect x="8" y="8" width="96" height="134" rx="12" fill="${P.sg2}"/><rect width="96" height="134" rx="12" fill="${P.sg}"/>
 <rect x="12" y="12" width="72" height="28" rx="4" fill="${P.ink}"/><rect x="44" y="22" width="32" height="8" rx="2" fill="${P.li}"/>
 ${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${12 + c * 25}" y="${50 + r * 20}" width="20" height="14" rx="4" fill="${r === 3 && c === 2 ? P.ink : P.pa}"/>`).join('')).join('')}</g>`;
const celular = () => `<g transform="translate(650 280) rotate(12)"><rect x="8" y="8" width="78" height="146" rx="14" fill="${P.sg2}"/><rect width="78" height="146" rx="14" fill="${P.ink}"/><rect x="7" y="14" width="64" height="118" rx="5" fill="${P.pa}"/>
 <circle cx="39" cy="54" r="20" fill="${P.sg}"/><path d="M29 54l7 7 13-14" stroke="${P.pa}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 <rect x="16" y="88" width="46" height="6" rx="3" fill="${P.pa2}"/><rect x="22" y="102" width="34" height="6" rx="3" fill="${P.pa2}"/><rect x="18" y="116" width="42" height="10" rx="5" fill="${P.ink}"/></g>`;
const monedas = () => `<g transform="translate(170 450)">${[[0, 60], [0, 44], [0, 28], [0, 12], [62, 60], [62, 44]].map(([x, y]) => `<ellipse cx="${x + 34}" cy="${y + 12}" rx="34" ry="12" fill="${P.go2}"/><rect x="${x}" y="${y}" width="68" height="12" fill="${P.go2}"/><ellipse cx="${x + 34}" cy="${y}" rx="34" ry="12" fill="${P.go}"/>`).join('')}
 <ellipse cx="96" cy="44" rx="18" ry="5" fill="none" stroke="${P.go2}" stroke-width="3"/><ellipse cx="34" cy="12" rx="18" ry="5" fill="none" stroke="${P.go2}" stroke-width="3"/></g>`;
const monitor = () => `<g transform="translate(540 430) rotate(-6)"><rect width="160" height="104" rx="8" fill="${P.ink}"/><rect x="8" y="8" width="144" height="80" rx="3" fill="${P.pa}"/>
 <circle cx="50" cy="48" r="28" fill="${P.sg}"/><path d="M50 48V20A28 28 0 0 1 76 58Z" fill="${P.ink}"/><path d="M50 48L76 58A28 28 0 0 1 64 72Z" fill="${P.li}"/>
 <rect x="94" y="26" width="46" height="6" rx="3" fill="${P.pa2}"/><rect x="94" y="42" width="36" height="6" rx="3" fill="${P.pa2}"/><rect x="94" y="58" width="42" height="6" rx="3" fill="${P.pa2}"/>
 <path d="M66 104H94L100 126H60Z" fill="${P.pa2}"/><rect x="44" y="124" width="72" height="8" rx="4" fill="${P.sg2}"/></g>`;
const recibo = () => `<g transform="translate(368 470) rotate(4)"><path d="M0 0H76V96L66 90 57 96 47 90 38 96 28 90 19 96 9 90 0 96Z" fill="${P.pa}"/>
 <rect x="12" y="14" width="34" height="6" rx="3" fill="${P.ink}"/>${[30, 42, 54].map(y => `<rect x="12" y="${y}" width="52" height="5" rx="2" fill="${P.pa2}"/>`).join('')}<rect x="36" y="68" width="28" height="8" rx="3" fill="${P.sg}"/></g>`;
const carpeta = () => `<g transform="translate(356 50) rotate(-4)"><path d="M0 10Q0 0 10 0H34L44 10H90Q98 10 98 18V66H0Z" fill="${P.sg2}"/><rect x="8" y="8" width="80" height="40" rx="3" fill="${P.pa}"/><path d="M-4 24H102L96 74H2Z" fill="${P.sg}"/></g>`;

const LINEAS = [[400, 300, 300, 210], [300, 210, 220, 180], [300, 210, 370, 140], [370, 140, 410, 110], [300, 210, 200, 330], [200, 330, 150, 320], [500, 290, 560, 210], [560, 210, 600, 170], [500, 290, 640, 330], [640, 330, 680, 330], [420, 360, 460, 430], [460, 430, 570, 450], [460, 430, 420, 480], [360, 360, 290, 420], [290, 420, 250, 470], [200, 330, 290, 420]];
const NODOS = [[300, 210, 8], [220, 180, 6], [370, 140, 6], [200, 330, 7], [560, 210, 8], [640, 330, 7], [460, 430, 8], [290, 420, 7], [570, 450, 5], [420, 480, 5], [500, 290, 6]];
const red = (L, N) => `<g stroke="${P.ln}" stroke-opacity=".5" stroke-width="3">${L.map(l => `<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}"/>`).join('')}</g><g fill="${P.nd}">${N.map(n => `<circle cx="${n[0]}" cy="${n[1]}" r="${n[2]}"/>`).join('')}</g>`;

// Escena principal: nube sincronizada conectada a factura, laptop, calculadora, celular, monedas, gráfico, recibo y carpeta.
export function escena(cls = '') {
  return svg('0 0 800 600', pet(70, 110, 30, .9, P.p1) + pet(700, 190, 120, .8, P.p2) + pet(470, 170, -35, .7, P.p3) + pet(80, 500, -20, 1, P.p2) + pet(720, 520, 200, .9, P.p1) + pet(330, 560, -60, .8, P.p1) + pet(540, 560, 160, .5, P.p3) + pet(740, 90, 60, .6, P.p1)
    + red(LINEAS, NODOS) + carpeta() + laptop() + factura() + calculadora() + celular() + monedas() + monitor() + recibo() + nube(), 'ilus-escena ' + cls);
}

// Ilustraciones pequeñas para pantallas vacías.
const SPOTS = {
  documentos: () => pet(30, 40, 20, .5, P.p1) + pet(270, 170, 190, .5, P.p2)
    + `<g transform="translate(110 40) rotate(-8)"><rect width="96" height="124" rx="6" fill="${P.pa2}"/></g><g transform="translate(116 34) rotate(4)"><rect x="6" y="6" width="96" height="124" rx="6" fill="${P.pa2}"/><rect width="96" height="124" rx="6" fill="${P.pa}"/><rect x="14" y="16" width="34" height="10" rx="3" fill="${P.ink}"/>${[40, 54, 68].map(y => `<rect x="14" y="${y}" width="66" height="6" rx="3" fill="${P.pa2}"/>`).join('')}<rect x="14" y="92" width="68" height="2" fill="${P.ink}"/></g>`
    + `<circle cx="222" cy="152" r="26" fill="${P.cl}"/><path d="M222 140v24M210 152h24" stroke="${P.li}" stroke-width="5" stroke-linecap="round"/>`,
  informe: () => pet(250, 30, 60, .5, P.p1) + pet(40, 180, -20, .5, P.p2)
    + `<rect x="82" y="52" width="150" height="120" rx="10" fill="${P.pa2}"/><rect x="74" y="44" width="150" height="120" rx="10" fill="${P.pa}"/>`
    + `<rect x="90" y="60" width="50" height="8" rx="3" fill="${P.ink}"/>${[[96, 30], [122, 18], [148, 10], [174, 6]].map(([x, h]) => `<rect x="${x}" y="${146 - h}" width="16" height="${h}" fill="${P.pa2}"/>`).join('')}<rect x="88" y="146" width="122" height="2" fill="${P.ink}"/>`
    + `<circle cx="218" cy="140" r="19" fill="${P.sg}" fill-opacity=".35"/><circle cx="218" cy="140" r="24" fill="none" stroke="${P.cl}" stroke-width="9"/><path d="M236 158l22 22" stroke="${P.cl}" stroke-width="12" stroke-linecap="round"/>`,
  nube: () => pet(40, 40, 30, .5, P.p3) + pet(260, 180, 200, .5, P.p1)
    + red([[160, 110, 62, 70], [160, 110, 262, 64], [160, 110, 70, 176], [160, 110, 252, 172]], [[62, 70, 8], [262, 64, 6], [70, 176, 6], [252, 172, 8]])
    + `<g transform="translate(160 112) scale(.48)"><path d="${NUBE}" fill="${P.cl}"/><path d="M-40 -6l28 28 54-56" stroke="${P.li}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
};
export const spot = tipo => svg('0 0 320 220', (SPOTS[tipo] || SPOTS.documentos)(), 'ilus-spot');

// Bloque de pantalla vacía: ilustración, mensaje y (opcional) un botón o enlace en HTML ya armado.
export const vacio = (texto, tipo = 'documentos', accion = '') =>
  `<div class="vacio">${spot(tipo)}<p>${texto}</p>${accion ? `<div>${accion}</div>` : ''}</div>`;
