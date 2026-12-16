/* Letralia TOPGAMES · aplicación de una sola página, sin dependencias. Los datos llegan en window.TG (datos/juegos.js). */
(() => {
'use strict';
const D = window.TG, M = D.meta, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const norma = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const J = D.jue.map((a, i) => { const o = { i }; M.campos.forEach((c, k) => o[c] = a[k]); o.b = norma(o.t); o.gid = o.gente ? o.gente.map(m => m[0]) : []; o.muj = o.gente && o.gente.filter(m => D.per[m[0]][2] === 0); if (!o.muj || !o.muj.length) o.muj = 0; return o; });
const MUJERES = D.per.filter(p => p[2] === 0).length, GE = M.genero;
D.jue = null;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const N = (x, d = 0) => x == null ? '–' : x.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' });
const med = l => l.length ? l.reduce((a, b) => a + b, 0) / l.length : null;
const mes = m => ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'][+m.slice(5) - 1];
const VENTANA = M.meses.length > 1 ? `${mes(M.meses[0])}-${mes(M.meses.at(-1))} de ${M.meses.at(-1).slice(0, 4)}` : `${mes(M.meses[0])} de ${M.meses[0].slice(0, 4)}`;
const FECHA = M.fecha.split('-').reverse().join('/');

// las fuentes que deciden la cima: cuatro, o tres en la versión publicable, que no lleva datos de IMDb
const IM = M.imdb != null;
const F = {
  vot: { n: 'Público', f: 'IMDb', l: 'P', c: 'p-im', col: '#ff3b00', u: 'votos', p: 'p_vot', que: 'Público' },
  vis: { n: 'Atención social', f: 'Wikipedia', l: 'A', c: 'p-wp', col: '#8b1cf0', u: 'vistas', p: 'p_vis' },
  cri: { n: 'Crítica', f: 'Prensa especializada', l: 'C', c: 'p-cr', col: '#00a84f', u: 'sobre 100', p: 'p_cri', d: 1 },
  ig: { n: 'Interés gamer', f: 'IGDB', l: 'G', c: 'p-ig', col: '#0050ff', u: 'percentil general', p: 'p_ig', d: 1 },
  res: { n: 'Steam', f: 'Steam', l: 'S', c: 'p-st', col: '#0f8ba8', u: 'reseñas', p: 'p_res', que: 'Comunidad de PC' } };
if (!IM) delete F.vot;
const FK = Object.keys(F).filter(k => k !== 'res'), NF = FK.length, NUM = IM ? 'cuatro' : 'tres', CON = IM ? 'vot' : 'vis', HU = IM ? 'votos en IMDb' : 'vistas en Wikipedia', esTop = (j, k) => j[F[k].p] >= 90;
const ico = d => `<svg class="ico" viewBox="0 0 24 24">${d}</svg>`;
const ICO = {
  juegos: ico('<path d="M7 8h10a4 4 0 0 1 4 4l-.6 4a2 2 0 0 1-4 1L15 15H9l-1.4 2a2 2 0 0 1-4-1L3 12a4 4 0 0 1 4-4zM8 10v3M6.5 11.500h3M16 11.500h1"/>'),
  sagas: ico('<path d="M4 7h11v13H4zM7 7V4h13v13h-5"/>'),
  companias: ico('<path d="M4 20V5h9v15M13 10h7v10M2 20h20M7 8h3M7 12h3M7 16h3M16 14h1M16 17h1"/>'),
  personas: ico('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M15.500 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2.200.8 3.500 2.700 3.500 5.500"/>'),
  plataformas: ico('<path d="M3 5h18v11H3zM8 20h8M12 16v4"/>'),
  paises: ico('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>') };
const MANDO = '<svg viewBox="0 0 32 24"><path d="M9 5h14a7 7 0 0 1 7 7l-1 5a3 3 0 0 1-6 2l-2-3H11l-2 3a3 3 0 0 1-6-2l-1-5a7 7 0 0 1 7-7zM10 8v5M7.5 10.500h5"/><circle cx="21" cy="12" r="1.100"/><circle cx="24" cy="9.500" r="1.100"/></svg>';

// ------------------------------------------------------------------ entidades
const ENT = {
  sagas: { c: ['sag'], l: D.sag, uno: 'saga', t: 'Sagas', s: 'Saga' },
  companias: { c: ['dev', 'edi'], l: D.cia, uno: 'compania', t: 'Compañías', s: 'Compañía' },
  personas: { c: ['gid'], l: D.per, uno: 'persona', t: 'Personas', s: 'Persona' },
  plataformas: { c: ['pla'], l: D.pla, uno: 'plataforma', t: 'Plataformas', s: 'Plataforma' },
  paises: { c: ['pai'], l: D.pai, uno: 'pais', t: 'Países', s: 'País' } };
const POR = { juego: new Map(J.map(j => [j.q, j])) };
for (const e of Object.values(ENT)) POR[e.uno] = new Map(e.l.map((x, i) => [x[0], i]));
const url = (t, q) => `#/${t}/${q}`;
const aJ = j => `<a href="${url('juego', j.q)}">${esc(j.t)}</a>`;
const aE = (k, i) => `<a href="${url(ENT[k].uno, ENT[k].l[i][0])}">${esc(ENT[k].l[i][1])}</a>`;

/** índice h: h juegos con al menos h millares de votos en IMDb (o de vistas en Wikipedia, sin IMDb) */
const indiceH = v => { const s = v.filter(x => x != null).sort((a, b) => b - a); let h = 0; while (h < s.length && s[h] / 1000 >= h + 1) h++; return h; };
const suma = (l, c) => l.reduce((a, j) => a + (j[c] || 0), 0) || null;
function resumen(l, o = {}) {
  const top = l.filter(j => j.tr > 0).length, cr = l.filter(j => j.cri != null).map(j => j.cri), gs = l.filter(j => j.p_ig != null).map(j => j.p_ig);
  return Object.assign(o, { js: l, num: l.length, top, pp: l.length ? top / l.length * 100 : 0, h: indiceH(l.map(j => j[CON])), vot: suma(l, 'vot'), vis: suma(l, 'vis'), res: suma(l, 'res'), cri: med(cr), ncri: cr.length, ig: med(gs), nig: gs.length });
}
function agrega(k, juegos, rol, quien = '') {
  const e = ENT[k], g = new Map(), campos = k === 'companias' && rol ? [rol] : e.c, de = k === 'personas' && (rol || quien) ? j => (j.gente || []).filter(m => (!rol || m[1].includes(+rol.slice(1))) && (quien === '' || D.per[m[0]][2] === +quien)).map(m => m[0]) : j => campos.flatMap(c => j[c]);
  for (const j of juegos) for (const i of new Set(de(j))) { let a = g.get(i); if (!a) g.set(i, a = []); a.push(j); }
  return [...g].map(([i, l]) => resumen(l, { i, n: e.l[i][1], x: e.l[i] }));
}

// ------------------------------------------------------------------ piezas
const casillas = j => `<span class="casillas" role="img" aria-label="En el top 10 % de: ${FK.filter(k => esTop(j, k)).map(k => F[k].n).join(', ') || 'ninguna'}">${FK.map(k => {
  const on = esTop(j, k), nd = j[F[k].p] == null;
  return `<i class="cs ${F[k].c}${on ? ' on' : nd ? ' nd' : ''}" title="${F[k].n} (${F[k].f}): ${on ? 'en el top 10 % de su periodo' : nd ? 'sin dato comparable' : 'fuera del top 10 %'}">${F[k].l}</i>`; }).join('')}</span>`;
const sub = j => [j.dev.length ? aE('companias', j.dev[0]) : '', j.y, j.pla.length ? (j.pla.length > 1 ? `${j.pla.length} plataformas` : esc(D.pla[j.pla[0]][1])) : ''].filter(Boolean).join(' · ');
const db = w => `<span class="db" aria-hidden="true"><i style="width:${Math.max(0, Math.min(100, w)).toFixed(1)}%"></i></span>`;
const leyenda = `<p class="leyenda leyenda-caja">${FK.map(k => `<span><i class="cs ${F[k].c} on">${F[k].l}</i><span>${F[k].n}<small>${F[k].f}</small></span></span>`).join('')}<span><i class="cs nd">·</i>sin dato</span></p>`;
const foto = (f, alt) => f ? `<figure class="ficha-img"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=420" alt="${esc(alt)}" onerror="this.parentNode.remove()"><figcaption><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f)}" target="_blank" rel="noopener">Wikimedia Commons: autoría y licencia</a></figcaption></figure>` : '';
const titulo = t => document.title = (t ? t + ' · ' : '') + 'Letralia TOPGAMES';
const barrasH = (l, c = '') => { const m = Math.max(...l.map(x => x[1])) || 1; return `<div class="barras-h ${c}">${l.map(([t, v, e]) => `<div class="bh"><span class="bh-l">${t}</span><span class="bh-b"><i style="width:${v / m * 100}%"></i></span><span class="bh-n">${e ?? N(v)}</span></div>`).join('')}</div>`; };
const cuenta = (l, f) => { const m = new Map(); l.forEach(j => f(j).forEach(x => m.set(x, (m.get(x) || 0) + 1))); return [...m].sort((a, b) => b[1] - a[1]); };

function cabecera(act) {
  const n = [['ranking', 'Rankings'], ['ver', 'Visualización'], ['indicadores', 'Indicadores'], ['descargas', 'Descargas'], ['acerca', 'Acerca de']];
  $('#cab').innerHTML = `<a class="marca" href="#/"><img src="assets/logo.png" alt=""><span>Letralia <b class="top10">TOPGAMES</b></span></a><nav>${n.map(([k, t]) => `<a href="#/${k}"${act === k ? ' class="activo"' : ''}>${t}</a>`).join('')}</nav>
  <a class="jugar-cab${act === 'mas-o-menos' ? ' activo' : ''}" href="#/mas-o-menos" aria-label="Más o menos: el juego de Letralia TOPGAMES">${MANDO}<span class="top10">Play!</span></a>`;
}
function buscador(caja) {
  const inp = $('input', caja), res = $('.qres', caja), val = (b, q) => b === q ? 0 : b.startsWith(q) ? 1 : (' ' + b).includes(' ' + q) ? 2 : 3;
  inp.addEventListener('input', () => {
    const q = norma(inp.value.trim()), r = []; if (q.length < 2) { res.hidden = true; return; }
    for (const j of J) if (j.b.includes(q)) r.push([val(j.b, q), j.i, url('juego', j.q), j.t, `juego · ${j.y}${j.dev.length ? ' · ' + D.cia[j.dev[0]][1] : ''}`]);
    for (const e of Object.values(ENT)) e.l.forEach((x, i) => { const b = norma(x[1]); if (b.includes(q)) r.push([val(b, q) - 0.5, i, url(e.uno, x[0]), x[1], e.s.toLowerCase()]); });
    r.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    res.innerHTML = r.slice(0, 12).map(x => `<a href="${x[2]}">${esc(x[3])}<span class="sub">${esc(x[4])}</span></a>`).join('') || '<p class="vacio">Sin resultados</p>'; res.hidden = false;
  });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') $('a', res)?.click(); if (e.key === 'Escape') res.hidden = true; });
}

// ------------------------------------------------------------------ portada
function inicio() {
  titulo('');
  const li = (l, f) => `<ol>${l.map(x => `<li>${f(x)}</li>`).join('')}</ol>`;
  const bloque = k => { const l = agrega(k, J).filter(x => x.num >= 5).sort((a, b) => b.top - a.top || b[CON] - a[CON]).slice(0, 10);
    return `<div><h3>${ENT[k].t}</h3>${li(l, x => `<span>${aE(k, x.i)}<span class="sub">${N(x.top)} de ${N(x.num)} juegos en el top 10 %</span></span><span class="ib"><i style="width:${x.top / l[0].top * 100}%"></i></span>`)}<a class="mas" href="#/ranking?tipo=${k}">${ICO[k]}Ranking de ${ENT[k].t.toLowerCase()} →</a></div>`; };
  const cif = [['juegos', J.filter(j => j.tr).length, 'juegos en la cima', `de ${N(J.length)} del corpus`], ['personas', D.per.length, 'personas', `${N(MUJERES)} son mujeres`], ['companias', D.cia.length, 'compañías', 'que desarrollan o editan'], ['plataformas', D.pla.length, 'plataformas', 'de la recreativa al móvil'], ['paises', new Set(J.flatMap(j => j.pai)).size, 'países', 'con juegos en el corpus']];
  $('#main').innerHTML = `<div class="pl-raya">${FK.map(k => `<i class="${F[k].c}"></i>`).join('')}</div><h1 class="lema">El videojuego, obra cultural del siglo XXI</h1>
  <div class="busca-portada"><input type="search" placeholder="Busca un juego, una persona, una compañía, una consola…" aria-label="Buscar"><div class="qres" hidden></div></div>
  <p class="entrada">Los videojuegos son cultura, y los datos lo muestran: se juegan, se critican, se premian y entran en los museos. Letralia TOPGAMES mide la atención que reciben los videojuegos de ${NUM} maneras: ${IM ? 'el público, que son los votos en IMDb; ' : ''}la atención social, que son las lecturas en Wikipedia; la crítica de la prensa especializada; y el interés gamer, que es cuántos usuarios de IGDB valoran cada juego. A la cima llega lo que está en el 10 % superior de su periodo en al menos uno.</p>
  <div class="cifras-inicio c5">${cif.map(c => `<a href="#/ranking?tipo=${c[0]}"><b>${N(c[1])}</b><span class="et">${c[2]}</span><span class="sub">${c[3]}</span><span class="ver">${ICO[c[0]]}Ver ranking</span></a>`).join('')}</div>
  <div class="tres"><div><h3>Juegos</h3>${li(J.slice(0, 10), j => `<span>${aJ(j)}<span class="sub">${sub(j)}</span></span>${casillas(j)}`)}<a class="mas" href="#/ranking">${ICO.juegos}Ranking de juegos →</a></div>${bloque('sagas')}${bloque('companias')}</div>
  <div class="tres dos">${bloque('plataformas')}${bloque('paises')}</div>
  <a class="ge-banda" href="#/ver/genero">${VENUS}<span><b>Mirada de género</b>Quién protagoniza y quién crea: ${N(J.filter(j => j.pf).length)} juegos con protagonista femenina y ${N(MUJERES)} creadoras con nombre propio.</span></a>`;
  buscador($('.busca-portada'));
}

// ------------------------------------------------------------------ rankings
const COLJ = { clave: ['vot', 'vis', 'cri', 'ig', 'wik', 'tr'], imdb: ['vot', 'not', 'tr'], wikipedia: ['vis', 'wik', 'ves', 'tr'], critica: ['cri', 'ncr', 'dif', 'tr'], steam: ['ig', 'res', 'pos', 'tr'], patrimonio: ['npr', 'nmu', 'ven', 'tr'] };
const FAMT = { clave: 'Indicadores clave', imdb: 'Público', wikipedia: 'Atención social', critica: 'Crítica', steam: 'Interés gamer', patrimonio: 'Patrimonio' };
const FAMC = { imdb: 'p-im', wikipedia: 'p-wp', critica: 'p-cr', steam: 'p-ig', patrimonio: 'p-pa' };
if (!IM) { COLJ.clave.shift(); delete COLJ.imdb; delete FAMT.imdb; }
const MAX = Object.fromEntries(['vot', 'vis', 'res', 'wik', 'ven'].map(c => [c, J.reduce((m, j) => Math.max(m, j[c] || 0), 0)]));
const lg = c => v => v ? Math.log10(v + 1) / Math.log10(MAX[c] + 1) * 100 : 0;
const notaOk = j => j.vot >= 50 ? j.not : null;      // con menos de 50 votos la media no se usa
const posOk = j => j.res >= 50 ? j.pos : null, publico = IM ? j => { const n = notaOk(j); return n == null ? null : n * 10; } : posOk;   // el público, sobre 100
const CJ = {
  vot: { t: 'Público', u: 'IMDb, votos', c: 'p-im', v: j => j.vot, w: lg('vot'), p: 'p_vot' },
  not: { t: 'Nota', u: 'IMDb, de 1 a 10', c: 'p-im', v: notaOk, d: 1, w: v => v * 10 },
  vis: { t: 'Atención social', u: 'Wikipedia, vistas', c: 'p-wp', v: j => j.vis, w: lg('vis'), p: 'p_vis' },
  wik: { t: 'Lenguas', u: 'Wikipedias', c: 'p-le', v: j => j.wik || null, w: v => v / MAX.wik * 100 },
  ves: { t: 'En español', u: 'Wikipedia, % de vistas', c: 'p-wp', v: j => j.vis >= 1000 ? j.vl[0] / j.vis * 100 : null, d: 1, s: ' %', w: v => v },
  cri: { t: 'Crítica', u: 'prensa, sobre 100', c: 'p-cr', v: j => j.cri, d: 1, w: v => v, p: 'p_cri' },
  ncr: { t: 'Fuentes', u: 'agregadores o revistas', c: 'p-cr', v: j => j.crd ? Object.keys(j.crd).length : null, w: v => v * 8 },
  dif: { t: 'Crítica − público', u: 'puntos', c: 'p-cr', v: j => j.cri != null && publico(j) != null ? j.cri - publico(j) : null, d: 1, w: v => 50 + v },
  ig: { t: 'Interés gamer', u: 'IGDB, percentil general', c: 'p-ig', v: j => j.ig, d: 1, w: v => v, p: 'p_ig' },
  res: { t: 'Steam', u: 'reseñas', c: 'p-st', v: j => j.res, w: lg('res'), p: 'p_res' },
  pos: { t: 'Positivas', u: 'Steam, % de reseñas', c: 'p-st', v: posOk, s: ' %', w: v => v },
  npr: { t: 'Premios', u: 'en Wikidata', c: 'p-pa', v: j => j.pre.length || null, w: v => v * 5 },
  nmu: { t: 'Museos', u: 'colecciones', c: 'p-pa', v: j => j.mus ? j.mus.length : null, w: v => v * 33 },
  ven: { t: 'Ventas', u: 'unidades', c: 'p-pa', v: j => j.ven, w: lg('ven') } };
const CE = { num: { t: 'Juegos', u: 'en el corpus' }, top: { t: 'Top 10 %', u: 'juegos' }, pp: { t: 'PP', u: '% en el top 10 %', d: 1, s: ' %' }, h: { t: 'Índice h', u: IM ? 'votos de IMDb' : 'vistas de Wikipedia', c: F[CON].c }, vot: { t: 'Público', u: 'IMDb, votos', c: 'p-im' }, vis: { t: 'Atención social', u: 'Wikipedia, vistas', c: 'p-wp' }, cri: { t: 'Crítica', u: 'prensa, media', c: 'p-cr', d: 1 }, ig: { t: 'Interés gamer', u: 'IGDB, percentil medio', c: 'p-ig', d: 1 } };
if (!IM) delete CE.vot;
const NOTAS = IM ? [['9', '9 o más'], ['8', '8 o más'], ['7', '7 o más'], ['6', '6 o más'], ['-5', 'Menos de 5']] : [['95', '95 % o más'], ['90', '90 % o más'], ['80', '80 % o más'], ['70', '70 % o más'], ['-50', 'Menos del 50 %']], CRITS = [['90', '90 o más'], ['80', '80 o más'], ['70', '70 o más'], ['-50', 'Menos de 50']];
const enRango = (v, f) => v != null && (f[0] === '-' ? v < -f : v >= +f);
const porNombre = (a, b) => a[1].localeCompare(b[1], 'es');
const OPPER = [['', 'Todos'], ...M.periodos.map((p, i) => [i, p])];

const MIRA = { pf: ['Protagonista femenina', j => j.pf], cm: ['Mujeres en la creación', j => j.muj], dm: ['Dirección o diseño de mujer', j => j.muj && j.muj.some(m => m[1].some(r => r < 2))] };
const lista = v => v ? v.split(',').filter(x => x !== '') : [];
/** exclusivo: no sale en ninguna plataforma fuera de las elegidas; sin elegir ninguna, sale en una sola */
const exclusivo = (j, pl = []) => !j.otr && j.pla.length > 0 && (pl.length ? j.pla.every(i => pl.includes(i)) : j.pla.length === 1);
function filtra(P) {
  const { per = '', pai = '' } = P, des = +P.desde || 0, has = +P.hasta || 9999, ic = POR.pais.get(pai), ge = lista(P.gen).map(Number), pl = lista(P.pla).map(q => POR.plataforma.get(q)), tg = P.genm === 'y', tp = P.plam === 'y', solo = P.plam === 'solo';
  const okG = j => !ge.length || (tg ? ge.every(i => j.gen.includes(i)) : ge.some(i => j.gen.includes(i)));
  const okP = j => solo ? exclusivo(j, pl) : !pl.length || (tp ? pl.every(i => j.pla.includes(i)) : pl.some(i => j.pla.includes(i)));
  return J.filter(j => (per === '' || j.per === +per) && okG(j) && okP(j) && (!pai || j.pai.includes(ic)) && j.y >= des && j.y <= has && (!P.mira || MIRA[P.mira]?.[1](j)) && (!P.nota || enRango(IM ? notaOk(j) : posOk(j), P.nota)) && (!P.critica || enRango(j.cri, P.critica)));
}
const subE = (k, x) => {
  const mas = x.js.reduce((a, b) => (b[CON] || 0) > (a[CON] || 0) ? b : a), e = x.x, ys = x.js.map(j => j.y), a = Math.min(...ys), b = Math.max(...ys);
  return { companias: () => [e[2] != null ? aE('paises', e[2]) : '', e[3] ? 'desde ' + e[3] : ''], plataformas: () => [esc(e[2] || ''), e[3] || ''], paises: () => [esc(e[3] || '')], personas: () => [papeles(x.js.map(j => j.gente.find(m => m[0] === x.i)))], sagas: () => [a === b ? a : `${a}-${b}`] }[k]().filter(Boolean).concat(aJ(mas)).join(' · ');
};
/** percentil de cada juego dentro de una seleccion, por fuente (rango medio en los empates); con menos de 30 juegos con dato, no se calcula */
const FC = { vot: 'IMDb', vis: 'Wikipedia', cri: 'prensa', ig: 'IGDB', res: 'Steam' };
function nivel(l) {
  const R = {};
  for (const k of Object.keys(F)) {
    const c = l.filter(j => j[k] != null).sort((a, b) => a[k] - b[k]); if (c.length < 30) continue;
    const m = R[k] = new Map();
    for (let a = 0; a < c.length;) { let b = a; while (b < c.length && c[b][k] === c[a][k]) b++; const p = (a + b) / 2 / c.length * 100; for (; a < b; a++) m.set(c[a], p); }
  }
  return R;
}
function ranking(P) {
  const tipo = ENT[P.tipo] ? P.tipo : 'juegos', esJ = tipo === 'juegos', fam = COLJ[P.fam] ? P.fam : 'clave', pct = P.ver === 'pct'; delete P.tipo;
  const sel = (k, t, ops, vacio = 'Todos') => `<label class="${P[k] ? 'usado' : ''}"><span>${t}</span><select data-k="${k}"><option value="">${vacio}</option>${ops.map(([v, n]) => `<option value="${v}"${P[k] === String(v) ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label>`;
  const varios = (k, t, ops, vacio, modos) => { const el = lista(P[k]), nm = new Map(ops.map(([v, n]) => [String(v), n]));
    return `<details class="multi${el.length || P[k + 'm'] ? ' usado' : ''}" data-k="${k}" data-vacio="${vacio}"><summary><span class="rt">${t}</span><span class="vl">${esc(rotulo(k, el.map(v => nm.get(v)), vacio))}</span></summary><div class="multi-caja">
      <div class="multi-modo" role="radiogroup" aria-label="${t}: cómo se combinan">${modos.map(([v, n, d]) => `<label title="${d}"><input type="radio" name="m-${k}" value="${v}"${(P[k + 'm'] || '') === v ? ' checked' : ''}>${n}</label>`).join('')}</div>
      ${ops.length > 20 ? `<input class="multi-q" type="search" placeholder="Buscar…" aria-label="Buscar en ${t}">` : ''}
      <div class="multi-l">${ops.map(([v, n]) => `<label><input type="checkbox" value="${v}"${el.includes(String(v)) ? ' checked' : ''}><span>${esc(n)}</span></label>`).join('')}</div><button type="button" class="multi-x">Quitar selección</button></div></details>`; };
  const rotulo = (k, n, vacio) => (P[k + 'm'] === 'solo' ? 'Exclusivos' + (n.length ? ': ' : '') : '') + (n.length ? n.length > 2 ? `${n.length} elegidos` : n.join(P[k + 'm'] === 'y' ? ' + ' : ', ') : P[k + 'm'] === 'solo' ? '' : vacio);
  const seg = (k, ops) => `<div class="seg">${ops.map(([v, t, c = '']) => `<button class="${c}${(P[k] ?? '') === String(v) ? ' activo' : ''}" data-k="${k}" data-v="${v}">${t}</button>`).join('')}</div>`;
  titulo('Rankings: ' + (esJ ? 'Juegos' : ENT[tipo].t));
  const conJ = new Set(J.flatMap(j => j.pai)), plOps = D.pla.map(x => [x[0], x[1]]), paOps = D.pai.filter((x, i) => conJ.has(i)).map(x => [x[0], x[1]]).sort(porNombre);
  $('#main').innerHTML = `<div class="pestanas">${[['juegos', 'Juegos'], ...Object.entries(ENT).map(([k, e]) => [k, e.t])].map(([k, t]) => `<a href="#/ranking?tipo=${k}"${k === tipo ? ' class="activo"' : ''}>${ICO[k]}${t}</a>`).join('')}</div>
  <div class="panel${innerWidth < 820 && !P.abierto ? ' plegado' : ''}"><button class="plegar">Filtros e indicadores <span>▾</span></button><div class="vista">
    <div class="grupo g-per"><span class="rot">Periodo de salida</span>${seg('per', OPPER)}</div>
    ${esJ ? `<div class="grupo"><span class="rot">Familia de indicadores</span>${seg('fam', Object.entries(FAMT).map(([k, t]) => [k === 'clave' ? '' : k, t, FAMC[k] ? 'pl ' + FAMC[k] : '']))}</div>
    <div class="grupo g-ver"><span class="rot">Mostrar</span>${seg('ver', [['', 'Valor bruto'], ['pct', 'Percentil']])}</div><div class="grupo"><span class="rot">Juegos</span>${seg('todo', [['', 'Solo la cima'], ['1', 'Todo el corpus']])}</div>` : ''}
    ${tipo === 'personas' ? `<div class="grupo"><span class="rot">Quién</span>${seg('quien', [['', 'Todas las personas'], ['0', 'Mujeres'], ['1', 'Hombres']])}</div><div class="grupo"><span class="rot">Oficio</span>${seg('rol', [['', 'Todos'], ...GE.papeles.map((x, i) => ['r' + i, x])])}</div>` : ''}
    ${tipo === 'companias' ? `<div class="grupo"><span class="rot">Papel</span>${seg('rol', [['', 'Todos'], ['dev', 'Desarrolla'], ['edi', 'Edita']])}</div>` : ''}
  </div><div class="filtros">${varios('gen', 'Géneros', D.fam.map((f, i) => [i, f]), 'Todos', [['', 'Cualquiera', 'Juegos con al menos uno de los elegidos'], ['y', 'Todos a la vez', 'Juegos que combinan todos los elegidos']])}${varios('pla', 'Plataformas', plOps, 'Todas', [['', 'En cualquiera', 'Juegos que salen en al menos una de las elegidas'], ['y', 'En todas', 'Juegos que salen en todas las elegidas'], ['solo', 'Exclusivos', 'Juegos que no salen fuera de las elegidas']])}${tipo !== 'paises' ? sel('pai', esJ ? 'País' : 'País del juego', paOps) : ''}
    <label class="${P.desde || P.hasta ? 'usado' : ''}"><span>Año, desde y hasta</span><span class="anios"><input data-k="desde" type="number" min="1950" max="2026" placeholder="1950" value="${esc(P.desde || '')}" aria-label="Desde el año"><input data-k="hasta" type="number" min="1950" max="2026" placeholder="2026" value="${esc(P.hasta || '')}" aria-label="Hasta el año"></span></label>
    ${sel('nota', IM ? 'Nota de IMDb' : 'Positivas en Steam', NOTAS, 'Todas')}${sel('critica', 'Nota de la crítica', CRITS, 'Todas')}${sel('mira', 'Mirada de género', Object.entries(MIRA).map(([k, x]) => [k, x[0]]), 'Sin filtrar')}${esJ ? '' : sel('min', 'Mínimo de juegos', [['1', 'Sin mínimo'], ['10', '10 o más'], ['25', '25 o más'], ['50', '50 o más']], '3 o más')}
    <label class="f-nom${P.q ? ' usado' : ''}"><span>Filtrar por nombre</span><input data-k="q" type="text" value="${esc(P.q || '')}"></label></div></div><div id="res"></div>`;
  $('.plegar').onclick = () => $('.panel').classList.toggle('plegado');
  const guarda = () => { const { abierto, ...R } = P; history.replaceState(null, '', '#/ranking?' + new URLSearchParams({ tipo, ...R })); };
  const cambia = (k, v) => { if (v === '') delete P[k]; else P[k] = v; if (k === 'fam') { delete P.o; delete P.asc; } delete P.pag; guarda(); };
  const repinta = () => ranking({ ...P, tipo, abierto: 1 });
  $$('.seg button').forEach(b => b.onclick = () => { cambia(b.dataset.k, b.dataset.v); repinta(); });
  $$('.filtros select').forEach(s => s.onchange = () => { cambia(s.dataset.k, s.value); repinta(); });
  $$('.multi').forEach(m => { const k = m.dataset.k;
    const pon = () => { const c = $$('.multi-l input:checked', m), modo = $('.multi-modo input:checked', m).value; cambia(k + 'm', modo); cambia(k, c.map(x => x.value).join(','));
      $('.vl', m).textContent = rotulo(k, c.map(x => x.nextElementSibling.textContent), m.dataset.vacio); m.classList.toggle('usado', !!(c.length || modo)); tabla(); };
    $$('.multi-l input, .multi-modo input', m).forEach(x => x.onchange = pon);
    $('.multi-x', m).onclick = () => { $$('input:checked', m).forEach(x => x.checked = false); $('.multi-modo input', m).checked = true; pon(); };
    const q = $('.multi-q', m); if (q) q.oninput = () => $$('.multi-l label', m).forEach(l => l.hidden = !norma(l.textContent).includes(norma(q.value.trim())));
    m.addEventListener('keydown', e => { if (e.key === 'Escape') { m.open = false; $('summary', m).focus(); } });
    m.ontoggle = () => { if (m.open) $$('.multi').forEach(o => { if (o !== m) o.open = false; }); }; });
  $$('.filtros > label input').forEach(s => s.oninput = () => { cambia(s.dataset.k, s.value.trim()); s.closest('label').classList.toggle('usado', !!s.value); tabla(); });
  function tabla() {
    const q = norma(P.q || ''), base = filtra(P), FR = base.length < J.length ? nivel(base) : {}, pc = (j, c) => FR[c] ? FR[c].get(j) ?? null : j[CJ[c].p], val = (j, c) => pct && CJ[c].p ? pc(j, c) : c === 'ig' && FR.ig ? pc(j, c) : CJ[c].v(j); let filas, cols, orden;
    if (esJ) {
      cols = COLJ[fam]; orden = cols.includes(P.o) ? P.o : fam === 'clave' ? 'tr' : cols[0]; filas = base.filter(j => (P.todo || j.tr) && (!q || j.b.includes(q)));
      if (orden !== 'tr') filas = filas.filter(j => val(j, orden) != null).sort((a, b) => val(b, orden) - val(a, orden) || a.i - b.i);
    } else {
      cols = Object.keys(CE); orden = cols.includes(P.o) ? P.o : 'top'; filas = agrega(tipo, base, P.rol, P.quien); if (FR.ig) filas.forEach(x => { x.ig = med(x.js.map(j => FR.ig.get(j)).filter(v => v != null)); }); filas = filas.filter(x => x.num >= +(P.min || 3) && (!q || norma(x.n).includes(q)));
      if (orden === 'cri' || orden === 'ig') filas = filas.filter(x => x['n' + orden] >= 3);
      filas.sort((a, b) => (b[orden] ?? -1) - (a[orden] ?? -1) || (b[CON] || 0) - (a[CON] || 0));
    }
    if (P.asc) filas.reverse();
    const n = filas.length, pag = Math.max(0, Math.min(+P.pag || 0, Math.ceil(n / 50) - 1)), vis = filas.slice(pag * 50, pag * 50 + 50), mx = {};
    if (!esJ) cols.forEach(c => mx[c] = c === 'cri' || c === 'pp' || c === 'ig' ? 100 : filas.reduce((m, x) => Math.max(m, x[c] || 0), 1));
    const fl = c => `<span class="flecha">${c === orden ? (P.asc ? '▲' : '▼') : '▾'}</span>`, cab = c => { const x = c === 'tr' ? { t: 'Transv.' } : (esJ ? CJ : CE)[c];
      return `<th class="n clic${x.c ? ' pl ' + x.c : ''}${orden === c ? ' orden' : ''}" data-o="${c}" tabindex="0">${x.t}${fl(c)}${x.u ? `<span class="ud">${esJ && FR[c] && (pct || c === 'ig') ? FC[c] + ', percentil en el filtro' : pct && x.p ? FC[c] + ', percentil de periodo' : x.u}</span>` : ''}</th>`; };
    const celJ = (j, c) => { if (c === 'tr') return `<td class="tv">${casillas(j)}</td>`; const x = CJ[c], v = val(j, c), p = pct && x.p;
      return `<td class="n ${x.c}"${x.p && j[x.p] != null ? ` title="${N(x.v(j), x.d)} ${F[c].u} · percentil ${N(pc(j, c), 1)}${FR[c] ? ' en el filtro' : ' en su periodo'}"` : ''}>${v == null ? '<span class="nc-o" title="Sin dato">–</span>' : (c === 'dif' && v > 0 ? '+' : '') + N(v, p ? 1 : x.d) + (p ? '' : x.s || '') + db(p ? v : x.w(v))}</td>`; };
    const celE = (x, c) => { const y = CE[c], v = x[c]; return `<td class="n ${y.c || ''}">${v == null ? '<span class="nc-o">–</span>' : N(v, y.d) + (y.s || '') + db(v / mx[c] * 100)}</td>`; };
    const cuerpo = vis.map((x, k) => `<tr><td class="pos">${pag * 50 + k + 1}</td><td class="nom${esJ ? ' cm' : ''}">${esJ ? mp(x) : ''}<span class="l1" title="${esc(esJ ? x.t : x.n)}">${esJ ? aJ(x) : aE(tipo, x.i)}</span><span class="sub">${esJ ? sub(x) : subE(tipo, x)}</span></td>${cols.map(c => esJ ? celJ(x, c) : celE(x, c)).join('')}</tr>`).join('');
    $('#res').innerHTML = `<div class="sobre-tabla"><p class="recuento">${N(n)} ${esJ ? 'juegos' : ENT[tipo].t.toLowerCase()}</p>${esJ ? leyenda : ''}</div><div class="tabla-caja" id="tabla"><table${esJ ? (cols.length < 5 ? ' class="una"' : '') : ' class="ent"'}><thead><tr><th></th><th>${esJ ? 'Juego' : ENT[tipo].s}</th>${cols.map(cab).join('')}</tr></thead><tbody>${cuerpo || `<tr><td></td><td colspan="${cols.length + 1}" class="aviso">Ningún resultado con estos filtros.</td></tr>`}</tbody></table></div>
      ${n > 50 ? `<div class="pag"><button data-p="-1"${pag ? '' : ' disabled'}>← anteriores</button><span>${N(pag * 50 + 1)}-${N(Math.min(n, pag * 50 + 50))} de ${N(n)}</span><button data-p="1"${(pag + 1) * 50 < n ? '' : ' disabled'}>siguientes →</button></div>` : ''}
      <div class="notas"><p><span class="notas-et">Cómo se lee</span>${esJ ? `La transversalidad cuenta en cuántas fuentes está el juego en el top 10 % de su periodo; los empates se ordenan por el percentil medio. El interés gamer ordena los juegos por cuántos usuarios los han valorado en IGDB y se da solo como percentil. Al filtrar, los percentiles se recalculan entre los juegos elegidos, si hay al menos 30 con dato. La cima y las casillas no cambian: siempre comparan con todos los juegos de su periodo. ${IM ? 'La nota de IMDb solo se usa con 50 votos o más.' : 'El porcentaje de positivas en Steam solo se usa con 50 reseñas o más.'} La atención social son vistas de Wikipedia: ${VENTANA}, en español, inglés, francés, alemán y japonés.${P.plam === 'solo' ? ' Exclusivo: Wikidata no anota el juego en ninguna plataforma fuera de las elegidas; si no eliges ninguna, son los que salen en una sola.' : ''}` : `Todas las columnas se recalculan con los filtros activos. Interés gamer: media de los percentiles de sus juegos, dentro del filtro o, sin filtros, de su periodo. PP: porcentaje de sus juegos en el top 10 %; en el corpus entero es el ${N(J.filter(j => j.tr).length / J.length * 100, 1)} %. Índice h: h juegos con al menos h millares de ${HU}. Un juego puede contar en más de una fila.${tipo === 'personas' ? ' Las personas y su género son los que constan en Wikidata; faltan muchos créditos, sobre todo fuera de la dirección y la música.' : ''}`} <a href="#/indicadores">Más en Indicadores</a>.</p></div>`;
    $$('th.clic').forEach(h => { h.onclick = () => { const o = h.dataset.o, asc = orden === o && !P.asc; delete P.asc; if (asc) P.asc = '1'; cambia('o', o); tabla(); }; h.onkeydown = e => e.key === 'Enter' && h.click(); });
    $$('.pag button').forEach(b => b.onclick = () => { P.pag = pag + +b.dataset.p; guarda(); tabla(); $('#res').scrollIntoView(); });
  }
  tabla();
}

// ------------------------------------------------------------------ fichas
const volver = t => `<p class="volver"><a href="#/ranking?tipo=${t}">← Ranking de ${t === 'juegos' ? 'juegos' : ENT[t].t.toLowerCase()}</a></p>`;
const dato = (t, v) => v ? `<div><dt>${t}</dt><dd>${v}</dd></div>` : '';
const cifra = (c, pl, v, u, pu = '') => `<div class="cifra ${c}"><span class="pl">${pl}</span><b>${v}</b><span class="ud">${u}</span><span class="pu">${pu}</span></div>`;
const linea = l => l.map(x => `<div><dt style="color:inherit">${esc(x)}</dt></div>`).join('');
const C4 = FK;
const tablaJ = (l, n = 0) => `<div class="tabla-caja tabla-rk${n && l.length > n ? ' plegada' : ''}"><table><thead><tr><th></th><th>Juego</th>${C4.map(c => `<th class="n pl ${CJ[c].c}">${CJ[c].t}<span class="ud">${CJ[c].u}</span></th>`).join('')}<th class="n">Transv.</th></tr></thead><tbody>${l.map((j, k) => `<tr${n && k >= n ? ' class="extra"' : ''}><td class="pos">${k + 1}</td><td class="nom cm">${mp(j)}<span class="l1" title="${esc(j.t)}">${aJ(j)}</span><span class="sub">${sub(j)}</span></td>${C4.map(c => `<td class="n ${CJ[c].c}">${j[c] == null ? '<span class="nc-o">–</span>' : N(j[c], CJ[c].d) + db(CJ[c].w(j[c]))}</td>`).join('')}<td class="tv">${casillas(j)}</td></tr>`).join('')}</tbody></table></div>${n && l.length > n ? `<button class="boton ver-todas">Ver los ${N(l.length)} juegos</button>` : ''}`;
const despliega = () => $('.ver-todas')?.addEventListener('click', ev => { $('.tabla-caja.plegada').classList.add('abierta'); ev.target.remove(); });
const comun = (a, b) => a.filter(x => b.includes(x)).length;

function juego(q) {
  const j = POR.juego.get(q); if (!j) return nada(); titulo(j.t);
  const L = (k, l) => l.map(i => aE(k, i)).join(', '), LN = { es: 'Español', en: 'Inglés', fr: 'Francés', de: 'Alemán', ja: 'Japonés' }, per = k => j[F[k].p] == null ? 'sin percentil' : 'percentil ' + N(j[F[k].p], 1);
  const afin = J.filter(x => x !== j && x.tr).map(x => [comun(x.sag, j.sag) * 2 + comun(x.gd, j.gd) * 1.5 + comun(x.gen, j.gen) * 0.3 + comun(x.dev, j.dev) - Math.abs(x.y - j.y) / 12, x]).sort((a, b) => b[0] - a[0] || a[1].i - b[1].i).slice(0, 8).map(x => x[1]);
  const enl = [['Wikidata', 'https://www.wikidata.org/wiki/' + j.q], j.wes && ['Wikipedia en español', 'https://es.wikipedia.org/wiki/' + encodeURIComponent(j.wes)], j.wen && ['Wikipedia en inglés', 'https://en.wikipedia.org/wiki/' + encodeURIComponent(j.wen)], j.tt && ['IMDb', `https://www.imdb.com/title/${j.tt}/`], j.igs && ['IGDB', 'https://www.igdb.com/games/' + j.igs], j.sid && ['Steam', 'https://store.steampowered.com/app/' + j.sid]].filter(Boolean);
  $('#main').innerHTML = `${volver('juegos')}<div class="ficha-top"><div><p class="tipo">Videojuego</p><h1>${esc(j.t)}</h1><p class="contexto">${[L('companias', j.dev), j.y, L('paises', j.pai)].filter(Boolean).join(' · ')}</p>
  <p style="margin-top:.7rem">${casillas(j)} <span class="gris">${j.tr ? `en el top 10 % de su periodo en ${j.tr} de ${FK.filter(k => j[F[k].p] != null).length} fuentes con dato` : 'fuera del top 10 % de su periodo'}</span></p>${j.pf ? `<p class="ge-et">${VENUS}<a href="#/ranking?mira=pf">Protagonista femenina</a></p>` : ''}</div><figure class="portada-j" id="portada" hidden></figure></div>
  <div class="cifras">${IM ? cifra('p-im', 'Público', N(j.vot), 'votos en IMDb' + (j.not ? ` · nota ${N(j.not, 1)}` : ''), per('vot')) : ''}${cifra('p-wp', 'Atención social', N(j.vis), 'vistas en Wikipedia', per('vis'))}${cifra('p-cr', 'Crítica', N(j.cri, 1), 'sobre 100, en prensa', per('cri'))}${cifra('p-ig', 'Interés gamer', N(j.ig, 1), 'percentil en IGDB', per('ig'))}${j.res == null ? '' : cifra('p-st', 'Steam', N(j.res), 'reseñas' + (j.pos != null ? ` · ${j.pos} % positivas` : ''), 'solo PC; no decide')}${cifra('p-le', 'Lenguas', N(j.wik), 'Wikipedias con artículo')}</div>
  <h2>Frente a su periodo (${M.periodos[j.per]})</h2><div class="retrato"><div class="fila ejes"><span></span><div class="escalera-ejes"><span>0-25</span><span>25-50</span><span>50-75</span><span>75-100</span></div><span class="val">percentil</span></div>
  ${FK.map(k => { const p = j[F[k].p]; return `<div class="fila ${F[k].c}"><span><i class="cs ${esTop(j, k) ? 'on' : p == null ? 'nd' : ''}">${F[k].l}</i> ${F[k].n}<small class="fte">${F[k].f}</small></span><div class="escalera"><span></span><span></span><span></span><span></span>${p == null ? '' : `<i style="left:${p}%"></i>`}</div><div class="val">${p == null ? `<span class="nc">${j[k] == null ? 'sin dato' : 'pocos juegos para comparar'}</span>` : `<b>${N(p, 1)}</b><span class="sub">entre ${N(M.celdas[k][j.per])} juegos</span>`}</div></div>`; }).join('')}</div>
  <h2>La obra</h2><div class="datos-grupos"><div class="dg"><h3>Ficha</h3><dl class="datos-lista">${dato('Saga', L('sagas', j.sag))}${dato('Desarrolla', L('companias', j.dev))}${dato('Edita', L('companias', j.edi))}${dato(j.paivia === 2 ? 'País (de la compañía)' : 'País', L('paises', j.pai))}${GE.papeles.map((o, r) => dato(o, (j.gente || []).filter(m => m[1].includes(r)).map(m => aE('personas', m[0])).join(', '))).join('')}${dato('Géneros', j.gd.map(i => esc(D.gd[i])).join(', '))}${dato('Ventas', j.ven && N(j.ven) + ' unidades')}</dl></div>
  <div class="dg"><h3>Plataformas (${j.pla.length})</h3><p style="margin-top:.5rem">${L('plataformas', j.pla) || '<span class="nc">No consta</span>'}</p></div>
  ${j.crd ? `<div class="dg p-cr"><h3>Crítica, por ${j.cvia === 2 ? 'revista' : 'agregador'}</h3><dl class="datos-lista">${Object.entries(j.crd).map(([k, v]) => dato(esc(k), N(v, 1))).join('')}</dl></div>` : ''}
  ${j.vl ? `<div class="dg p-wp"><h3>Vistas por lengua</h3>${barrasH(j.vl.map((v, i) => [LN[M.lenguas[i]], v]), 'p-wp')}</div>` : ''}
  ${j.pre.length ? `<div class="dg p-pa"><h3>Premios (${j.pre.length})</h3><dl class="datos-lista">${linea(j.pre.map(i => D.pre[i]))}</dl></div>` : ''}${j.mus ? `<div class="dg p-pa"><h3>En colecciones de museo</h3><dl class="datos-lista">${linea(j.mus)}</dl></div>` : ''}</div>
  <h2>Juegos próximos en la cima</h2>${tablaJ(afin)}
  <div class="procedencia"><h2>De dónde sale</h2><p>${enl.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join(' · ')}</p>${j.ttv === 2 ? '<p>El enlace con IMDb no estaba en Wikidata: se ha hecho por título y año.</p>' : ''}<p>Vistas de ${VENTANA}; el resto, a ${FECHA}.</p></div>`;
  portada(j).then(p => { const f = $('#portada'); if (!p || !f || !location.hash.includes(j.q)) return;
    f.innerHTML = `<img src="${esc(p.u)}" alt="Imagen de ${esc(j.t)}"><div class="logos-p">${j.pla.slice(0, 8).map(i => `<a href="${url('plataforma', D.pla[i][0])}">${logoP(i)}</a>`).join('')}${j.pla.length > 8 ? `<span class="lg-t">+${j.pla.length - 8}</span>` : ''}</div><figcaption>Imagen: <a href="${p.e}" target="_blank" rel="noopener">${p.f}</a>. Derechos de sus titulares.</figcaption>`; f.hidden = false; });
}
function entidad(k, q) {
  const e = ENT[k], i = POR[e.uno].get(q); if (i == null) return nada();
  const x = e.l[i], l = J.filter(j => e.c.some(c => j[c].includes(i))), r = resumen(l), ys = l.map(j => j.y), dv = l.filter(j => j.dev.includes(i)).length; titulo(x[1]);
  const ctx = { companias: () => [x[2] != null ? aE('paises', x[2]) : '', x[3] ? 'fundada en ' + x[3] : '', x[6] ? 'sede en ' + esc(x[6]) : '', x[5] ? 'matriz: ' + esc(x[5]) : ''], plataformas: () => [esc(x[2] || ''), x[3] ? 'desde ' + x[3] : '', x[5] ? N(x[5]) + ' unidades vendidas' : ''], paises: () => [esc(x[3] || '')], personas: () => [papeles(l.map(j => j.gente.find(m => m[0] === i))), `${Math.min(...ys)}-${Math.max(...ys)}`], sagas: () => [l.length ? `${Math.min(...ys)}-${Math.max(...ys)}` : ''] }[k]().filter(Boolean).join(' · ');
  const grupo = (t, kk, f) => { const g = cuenta(l, f).slice(0, 8); return g.length ? `<div class="dg"><h3>${t}</h3>${barrasH(g.map(([y, n]) => [kk ? aE(kk, y) : `<a href="#/ranking?gen=${y}">${esc(D.fam[y])}</a>`, n]))}</div>` : ''; };
  $('#main').innerHTML = `${volver(k)}<div class="ficha-top"><div><p class="tipo">${e.s}</p><h1>${esc(x[1])}</h1><p class="contexto">${ctx}</p></div>${foto(k === 'companias' || k === 'plataformas' ? x[4] : null, x[1])}</div>
  <div class="cifras">${cifra('', 'Corpus', N(r.num), 'juegos', k === 'companias' ? `${N(dv)} como desarrolladora` : '')}${cifra('', 'Cima', N(r.top), 'juegos en el top 10 %', `PP ${N(r.pp, 1)} %`)}${k === 'plataformas' ? cifra('', 'Exclusivos', `<a href="#/ranking?pla=${q}&plam=solo&todo=1">${N(l.filter(j => exclusivo(j, [i])).length)}</a>`, 'solo en esta plataforma') : ''}${IM ? cifra('p-im', 'Público', N(r.vot), 'votos en IMDb', 'índice h: ' + r.h) : ''}${cifra('p-wp', 'Atención social', N(r.vis), 'vistas en Wikipedia', IM ? VENTANA : 'índice h: ' + r.h)}${cifra('p-cr', 'Crítica', N(r.cri, 1), 'media en prensa, sobre 100', `${N(r.ncri)} juegos con nota`)}${cifra('p-ig', 'Interés gamer', N(r.ig, 1), 'percentil medio en IGDB', `${N(r.nig)} juegos con dato`)}</div>
  ${l.length ? `<h2>En el tiempo</h2>${cronologia(l)}<h2>Sus juegos</h2>${tablaJ(l, 10)}<h2>Perfil</h2><div class="datos-grupos">${grupo('Géneros', null, j => j.gen)}${k !== 'plataformas' ? grupo('Plataformas', 'plataformas', j => j.pla) : ''}${k !== 'paises' ? grupo('Países', 'paises', j => j.pai) : ''}${grupo('Compañías', 'companias', j => [...new Set([...j.dev, ...j.edi])].filter(y => k !== 'companias' || y !== i))}${k !== 'personas' ? grupo('Personas', 'personas', j => j.gid) : ''}${k !== 'sagas' ? grupo('Sagas', 'sagas', j => j.sag) : ''}</div>` : '<p class="aviso">Sin juegos en el corpus.</p>'}
  <div class="procedencia"><p><a href="https://www.wikidata.org/wiki/${x[0]}" target="_blank" rel="noopener">Ficha en Wikidata</a>. Solo cuenta los juegos del corpus, no su catálogo completo.</p></div>`;
  despliega();
}
function cronologia(l) {
  const a = Math.min(...l.map(j => j.y)), b = 2026, W = 1080, H = 190, n = b - a + 1, bw = Math.min(60, (W - 40) / n), c = {}; l.forEach(j => { (c[j.y] ??= [0, 0])[j.tr ? 1 : 0]++; });
  const m = Math.max(...Object.values(c).map(x => x[0] + x[1])), y = v => v / m * (H - 40); let s = '';
  for (let t = a; t <= b; t++) {
    const x = 30 + (t - a) * bw, [o, p] = c[t] || [0, 0], w = Math.max(1, bw - 2), g = `data-g="${t}|${p} en el top 10 %, ${o} fuera"`;
    if (p) s += `<rect x="${x}" y="${H - 20 - y(p)}" width="${w}" height="${y(p)}" fill="#d61d57" ${g}/>`;
    if (o) s += `<rect x="${x}" y="${H - 20 - y(p) - y(o)}" width="${w}" height="${Math.max(1, y(o) - (p ? 2 : 0))}" fill="#c9c9c9" ${g}/>`;
    if (n < 16 || t % 5 === 0) s += `<text x="${x + bw / 2}" y="${H - 4}" text-anchor="middle">${t}</text>`;
  }
  return `<div class="graf-caja"><svg class="grafico" viewBox="0 0 ${W} ${H}"><line class="cero" x1="30" x2="${W - 10}" y1="${H - 20}" y2="${H - 20}"/><text x="24" y="${H - 20 - y(m) + 8}" text-anchor="end">${m}</text>${s}</svg></div><p class="leyenda-c"><span><i class="cv-l" style="background:#d61d57"></i>en el top 10 %</span><span><i class="cv-l" style="background:#c9c9c9"></i>fuera</span></p>`;
}

// ------------------------------------------------------------------ visualización
const VIS = { mapa: 'Mapa', tiempo: 'Géneros en el tiempo', consolas: 'Vida de las plataformas', critica: 'Crítica y público', coincidencias: 'Coincidencias', perlas: 'Perlas cultumétricas', genero: 'Mirada de género' };
function ver(v, P) {
  v = VIS[v] ? v : 'mapa'; titulo('Visualización: ' + VIS[v]);
  $('#main').innerHTML = `<h1>Visualización</h1><p class="entrada">Siete maneras de mirar los datos: de dónde vienen los juegos, cómo cambian los géneros, cuánto dura una consola, cuándo discrepan crítica y público, en qué fuentes coinciden, unas perlas comentadas y qué lugar ocupan las mujeres, dentro y detrás de la pantalla.</p><div class="pestanas pest-vis">${Object.entries(VIS).map(([k, t]) => `<a href="#/ver/${k}"${k === v ? ' class="activo"' : ''}>${t}</a>`).join('')}</div><div class="escenario" id="esc"></div>`;
  ({ mapa, tiempo, consolas, critica, coincidencias, perlas, genero })[v](P);
  $$('#esc .seg button').forEach(b => b.onclick = () => { if (b.dataset.v === '') delete P[b.dataset.k]; else P[b.dataset.k] = b.dataset.v; history.replaceState(null, '', `#/ver/${v}?` + new URLSearchParams(P)); const y = scrollY; ver(v, P); scrollTo(0, y); });
}
const ctl = (P, grupos) => `<div class="ctl-esc"><div class="vista">${grupos.map(([k, t, ops, c = '']) => `<div class="grupo ${c}"><span class="rot">${t}</span><div class="seg">${ops.map(([o, n]) => `<button${(P[k] ?? '') === String(o) ? ' class="activo"' : ''} data-k="${k}" data-v="${o}">${n}</button>`).join('')}</div></div>`).join('')}</div></div>`;
const OPGEN = [['', 'Todos'], ...D.fam.map((f, i) => [i, f])], OPTODO = ['todo', 'Juegos', [['', 'Todo el corpus'], ['1', 'Solo la cima']]];
function mapa(P) {
  const MED = { '': ['Juegos', 'num', '#000', 'juegos', 'de los juegos'], top: ['Top 10 %', 'top', '#d61d57', 'juegos en el top 10 %', 'de los juegos de la cima'], ...(IM && { vot: ['Público (IMDb)', 'vot', F.vot.col, 'votos', 'de los votos de IMDb'] }), vis: ['Atención social (Wikipedia)', 'vis', F.vis.col, 'vistas', 'de las vistas de Wikipedia'], res: ['Steam', 'res', F.res.col, 'reseñas', 'de las reseñas de Steam'] };
  const [, k, col, u, frase] = MED[P.m || ''] || MED[''], base = filtra({ per: P.per, gen: P.gen }), r = agrega('paises', base).filter(x => x[k]).sort((a, b) => b[k] - a[k]), tot = suma(base.filter(j => j.pai.length).map(j => ({ v: k === 'num' ? 1 : k === 'top' ? +(j.tr > 0) : j[k] })), 'v');
  const MP = window.MAPA, mx = r[0]?.[k] || 1, rad = v => Math.sqrt(v / mx) * 52, pts = r.filter(x => MP.p[x.x[2]]), xy = x => MP.p[x.x[2]];
  $('#esc').innerHTML = `<p class="lede">${r.length ? `<b>${esc(r[0].n)}</b> participa en el <b>${N(r[0][k] / tot * 100, 1)} %</b> ${frase}${r[1] ? `; <b>${esc(r[1].n)}</b>, en el <b>${N(r[1][k] / tot * 100, 1)} %</b>` : ''}.` : 'Ningún juego con estos filtros.'}</p>
  ${ctl(P, [['m', 'Medida', Object.entries(MED).map(([o, x]) => [o, x[0]])], ['per', 'Periodo', OPPER, 'g-per'], ['gen', 'Género', OPGEN]])}
  <div class="mapa-esc"><svg id="mapa" viewBox="0 10 1000 440"><path class="esfera" d="${MP.b}"/><g id="g-paises">${Object.values(MP.p).map(p => `<path d="${p[0]}"/>`).join('')}</g>
  ${pts.map(x => `<a href="${url('pais', x.x[0])}" aria-label="${esc(x.n)}"><circle class="bb" style="--b:${col}" cx="${xy(x)[1]}" cy="${xy(x)[2]}" r="${Math.max(2, rad(x[k])).toFixed(1)}" data-g="${esc(x.n)}|${N(x[k])} ${u}"/></a>`).join('')}
  ${pts.filter(x => rad(x[k]) >= 15).map(x => `<text class="et-m" text-anchor="middle" x="${xy(x)[1]}" y="${xy(x)[2] + 3}">${esc(x.n)}</text>`).join('')}</svg></div>
  <p class="sub-esc">Un juego cuenta en cada uno de sus países: los de los estudios que lo desarrollan, contrastados con el país de origen que anota Wikidata (detalles en Indicadores). Pulsa un círculo para abrir el país.</p>${r.length ? `<h2 class="h-esc">Los veinte primeros</h2>${barrasH(r.slice(0, 20).map(x => [aE('paises', x.i), x[k]]))}` : ''}`;
}
const PAL = ['#000', '#d61d57', '#0050ff', '#00a84f', '#ffb000', '#8b1cf0', '#00b3d4', '#ff3b00', '#7aa800', '#8a5a2b', '#e67fb0', '#6b7280', '#003f7d', '#c9a400', '#bdbdbd'];
function tiempo(P) {
  const a0 = 1978, a1 = 2025, W = 1080, H = 460, base = J.filter(j => j.y >= a0 && j.y <= a1 && j.gen.length && (!P.todo || j.tr)), g = D.fam.map(() => ({}));
  base.forEach(j => j.gen.forEach(i => g[i][j.y] = (g[i][j.y] || 0) + 1 / j.gen.length));
  const an = Array.from({ length: a1 - a0 + 1 }, (_, i) => a0 + i), suave = (i, t) => med([t - 1, t, t + 1].filter(x => x >= a0 && x <= a1).map(x => g[i][x] || 0)), tot = an.map(t => D.fam.reduce((s, _, i) => s + suave(i, t), 0) || 1), X = t => 34 + (t - a0) / (a1 - a0) * (W - 260), Y = v => 12 + v * (H - 40);
  const dif = D.fam.map((f, i) => [f, suave(i, a1) / tot.at(-1) - suave(i, 1990) / tot[1990 - a0]]).sort((a, b) => b[1] - a[1]), et = []; let acu = an.map(() => 0), s = '';
  D.fam.forEach((f, i) => {
    const sup = an.map((t, k) => acu[k] + suave(i, t) / tot[k]), p = (l, r) => { const q = an.map((t, k) => `${X(t).toFixed(1)},${Y(l[k]).toFixed(1)}`); return (r ? q.reverse() : q).join('L'); };
    s += `<a href="#/ranking?gen=${i}"><path d="M${p(sup)}L${p(acu, true)}Z" fill="${PAL[i]}" fill-opacity=".82" stroke="#fff" data-g="${f}|${N(base.filter(j => j.gen.includes(i)).length)} juegos"/></a>`; et.push([f, (Y(sup.at(-1)) + Y(acu.at(-1))) / 2, i, sup.at(-1) - acu.at(-1)]); acu = sup; });
  for (let i = 1; i < et.length; i++) et[i][1] = Math.max(et[i][1], et[i - 1][1] + 16);
  for (let i = et.length - 1, l = H - 24; i >= 0; i--) { et[i][1] = Math.min(et[i][1], l); l = et[i][1] - 16; }
  $('#esc').innerHTML = `<p class="lede">Entre 1990 y ${a1}, <b>${dif[0][0]}</b> es el género que más peso gana y <b>${dif.at(-1)[0]}</b>, el que más pierde.</p>${ctl(P, [OPTODO])}
  <div class="graf-caja" style="margin-top:1.2rem"><svg class="grafico" viewBox="0 0 ${W} ${H}">${s}${an.filter(t => t % 5 === 0).map(t => `<text x="${X(t)}" y="${H - 8}" text-anchor="middle">${t}</text>`).join('')}${et.map(([f, y, i, v]) => `<circle cx="${X(a1) + 12}" cy="${y}" r="4.500" fill="${PAL[i]}"/><text x="${X(a1) + 21}" y="${y + 4}">${f} <tspan class="fuerte">${N(v * 100)} %</tspan></text>`).join('')}</svg></div><p class="sub-esc">Peso de cada género entre los juegos de cada año, con media móvil de tres años. Un juego con varios géneros se reparte entre ellos. Los porcentajes de la derecha son de ${a1}. Pulsa un género para ver su ranking.</p>`;
}
function consolas(P) {
  const r = agrega('plataformas', J.filter(j => !P.todo || j.tr)).filter(x => x.num >= (P.todo ? 15 : 60)).map(x => { const ys = x.js.map(j => j.y).sort((a, b) => a - b), q = p => ys[Math.floor((ys.length - 1) * p)]; return { ...x, a: q(0.05), m: q(0.5), b: q(0.95), ys }; }).sort((a, b) => a.m - b.m || a.a - b.a);
  const W = 1080, X = t => 210 + (t - 1975) / 52 * (W - 280), H = r.length * 22 + 40, prop = x => { const s = (x.x[3] ? x.ys.filter(y => y >= x.x[3]) : x.ys); return s[Math.floor((s.length - 1) * 0.95)] - s[0]; }, larga = r.filter(x => x.x[2]).sort((a, b) => prop(b) - prop(a))[0];
  $('#esc').innerHTML = `<p class="lede">Entre las máquinas con fabricante, la de vida más larga es <b>${esc(larga.n)}</b>: ${prop(larga)} años de juegos desde que salió.</p>${ctl(P, [OPTODO])}<div class="graf-caja" style="margin-top:1.2rem"><svg class="grafico" viewBox="0 0 ${W} ${H}">${[1980, 1990, 2000, 2010, 2020].map(t => `<line class="guia" x1="${X(t)}" x2="${X(t)}" y1="18" y2="${H - 10}"/><text x="${X(t)}" y="12" text-anchor="middle">${t}</text>`).join('')}
  ${r.map((x, i) => { const y = 32 + i * 22, c = {}; x.ys.forEach(t => c[t] = (c[t] || 0) + 1); const m = Math.max(...Object.values(c));
    return `<a href="${url('plataforma', x.x[0])}"><text x="200" y="${y + 4}" text-anchor="end" class="fuerte">${esc(x.n)}</text><line x1="${X(Math.max(1975, x.a))}" x2="${X(x.b)}" y1="${y}" y2="${y}" stroke="#cfcfcf"/>${Object.entries(c).filter(([t]) => +t >= 1975).map(([t, n]) => `<circle cx="${X(+t)}" cy="${y}" r="${(Math.sqrt(n / m) * 8).toFixed(1)}" fill="${+t === x.m ? '#d61d57' : '#000'}" fill-opacity="${+t === x.m ? 1 : 0.55}" data-g="${esc(x.n)}, ${t}|${n} juegos"/>`).join('')}<text x="${W - 46}" y="${y + 4}">${N(x.num)}</text></a>`; }).join('')}</svg></div>
  <p class="sub-esc">Cada punto es un año: su tamaño compara ese año con el mejor de la misma plataforma; en rosa, el año mediano. La fecha es la de la primera salida del juego, así que las reediciones de clásicos adelantan el comienzo de las plataformas nuevas. A la derecha, juegos.</p>`;
}
const rangos = v => { const o = v.map((x, i) => [x, i]).sort((a, b) => a[0] - b[0]), r = []; for (let i = 0; i < o.length;) { let k = i; while (k < o.length && o[k][0] === o[i][0]) k++; for (let m = i; m < k; m++) r[o[m][1]] = (i + k - 1) / 2; i = k; } return r; };
const spearman = l => { const p = rangos(l.map(x => x[0])), q = rangos(l.map(x => x[1])), a = med(p), b = med(q); let x = 0, y = 0, z = 0; p.forEach((v, i) => { x += (v - a) * (q[i] - b); y += (v - a) ** 2; z += (q[i] - b) ** 2; }); return x / Math.sqrt(y * z); };
function critica(P) {
  const pu = j => IM ? j.not : j.pos, rp = v => IM ? N(v, 1) : v + ' %', [y0, y1] = IM ? [2, 10] : [20, 100], k = IM ? 'vot' : 'res';
  const l = filtra({ per: P.per, gen: P.gen }).filter(j => j.cri != null && j[k] >= 200 && pu(j) != null), W = 1080, H = 560, X = v => 50 + (v - 25) / 75 * (W - 80), Y = v => H - 40 - (v - y0) / (y1 - y0) * (H - 60), d = j => j.cri - publico(j), dt = [...l].sort((a, b) => d(a) - d(b)), rho = l.length > 9 ? spearman(l.map(j => [j.cri, pu(j)])) : null;
  const lista = (t, ls, c) => `<div class="perla ${c}"><h3>${t}</h3><ol>${ls.map(j => `<li><span>${aJ(j)} <span class="gris">${j.y}</span></span><span class="v">${N(j.cri)} / ${rp(pu(j))}</span></li>`).join('')}</ol></div>`;
  $('#esc').innerHTML = `<p class="lede">${rho == null ? 'Hay muy pocos juegos con las dos notas para comparar.' : `Crítica y público ${rho > 0.7 ? 'coinciden mucho' : rho > 0.45 ? 'coinciden a medias' : 'coinciden poco'}: la correlación es <b>ρ ${N(rho, 2)}</b>.`}</p>${ctl(P, [['per', 'Periodo', OPPER, 'g-per'], ['gen', 'Género', OPGEN]])}
  <div class="graf-caja" style="margin-top:1.2rem"><svg class="grafico" viewBox="0 0 ${W} ${H}">${[30, 40, 50, 60, 70, 80, 90, 100].map(v => `<line class="guia" x1="${X(v)}" x2="${X(v)}" y1="20" y2="${H - 40}"/><text x="${X(v)}" y="${H - 24}" text-anchor="middle">${v}</text>`).join('')}${[0, 1, 2, 3, 4].map(i => y0 + i * (y1 - y0) / 4).map(v => `<line class="guia" x1="50" x2="${W - 30}" y1="${Y(v)}" y2="${Y(v)}"/><text x="42" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}<line x1="${X(25)}" y1="${Y(y1 / 4)}" x2="${X(100)}" y2="${Y(y1)}" stroke="#d61d57" stroke-dasharray="4 4"/>
  ${[...l].sort((a, b) => b[k] - a[k]).map(j => `<a href="${url('juego', j.q)}"><circle class="pt-d" cx="${X(Math.max(25, j.cri)).toFixed(1)}" cy="${Y(Math.max(y0, pu(j))).toFixed(1)}" r="${(2.2 + Math.min(14, Math.sqrt(j[k]) / (IM ? 22 : 60))).toFixed(1)}" fill="${d(j) > 12 ? '#00a84f' : d(j) < -12 ? '#ff3b00' : '#555'}" data-g="${esc(j.t)} (${j.y})|crítica ${N(j.cri)} · público ${rp(pu(j))}"/></a>`).join('')}<text x="${W - 30}" y="${H - 6}" text-anchor="end" class="fuerte">Crítica, sobre 100 →</text><text x="50" y="12" class="fuerte">↑ ${IM ? 'Nota de IMDb' : 'Reseñas positivas en Steam, %'}</text></svg></div>
  <p class="sub-esc">${N(l.length)} juegos con nota de la crítica y 200 ${IM ? 'votos o más en IMDb' : 'reseñas o más en Steam'}. Sobre la línea de puntos, las dos cifras valen lo mismo.${IM ? '' : ' No miden igual: Steam da el porcentaje de jugadores que lo recomiendan, no una nota.'} En verde, la crítica puntúa más de 12 puntos por encima; en naranja, el público. El tamaño son ${IM ? 'los votos' : 'las reseñas'}.</p><div class="perlas">${lista('Los que defiende el público', dt.slice(0, 8), IM ? 'p-im' : 'p-st')}${lista('Los que defiende la crítica', dt.slice(-8).reverse(), 'p-cr')}</div>`;
}
function coincidencias() {
  const g = new Map(); J.forEach(j => { if (j.tr) { const c = FK.map(k => esTop(j, k) ? 1 : 0).join(''); if (!g.has(c)) g.set(c, []); g.get(c).push(j); } });
  const r = [...g].sort((a, b) => b[1].length - a[1].length), m = r[0][1].length, enT = J.filter(j => j.tr), cu = J.filter(j => j.tr === NF), solo = enT.filter(j => j.tr === 1).length;
  const pares = FK.flatMap((a, i) => FK.slice(i + 1).map(b => { const l = J.filter(j => j[F[a].p] != null && j[F[b].p] != null), p = spearman(l.map(j => [j[F[a].p], j[F[b].p]])); return [`${F[a].n} y ${F[b].n}`, Math.max(0, p), N(p, 2), l.length]; })).sort((a, b) => b[1] - a[1]);
  $('#esc').innerHTML = `<p class="lede">Solo <b>${cu.length}</b> juegos están en la cima de las ${NUM} fuentes; el <b>${N(solo / enT.length * 100)} %</b> de los de la cima lo está en una sola.</p>${leyenda}<div style="margin-top:1rem">${r.map(([c, l]) => `<div class="coin"><span class="casillas">${FK.map((k, i) => `<i class="cs ${F[k].c}${c[i] === '1' ? ' on' : ''}">${F[k].l}</i>`).join('')}</span><span class="bh-b"><i style="display:block;height:100%;background:#000;width:${l.length / m * 100}%"></i></span><span class="n">${N(l.length)}</span><span class="ejm">${l.slice(0, 3).map(aJ).join(', ')}</span></div>`).join('')}</div>
  <h2 class="h-esc">Cuánto se parecen las fuentes</h2><p class="sub-ind">Correlación de Spearman entre los percentiles de los juegos con dato en las dos fuentes: 1 es el mismo orden; 0, ninguna relación.</p>${barrasH(pares)}
  <h2 class="h-esc">Los ${cu.length} de las ${NUM} fuentes</h2>${tablaJ(cu, 15)}`;
  despliega();
}
function perlas() {
  const art = (c, t, p, l, f) => l.length ? `<article class="perla ${c}"><h3>${t}</h3><p>${p}</p><ol>${l.slice(0, 7).map(j => `<li><span>${aJ(j)} <span class="gris">${j.y}</span></span><span class="v">${f(j)}</span></li>`).join('')}</ol></article>` : '';
  const por = (f, v) => J.filter(f).sort((a, b) => v(b) - v(a)), esp = POR.pais.get('Q29'), pes = j => j.vl[0] / j.vis * 100;
  $('#esc').innerHTML = `<p class="lede">Ocho curiosidades que salen al cruzar las fuentes.</p><div class="perlas">
  ${art('p-wp', 'Clásicos que siguen vivos', `Juegos anteriores a 1990 más leídos en Wikipedia (${VENTANA}).`, por(j => j.y < 1990 && j.vis, j => j.vis), j => N(j.vis))}
  ${art('p-pa', 'En el museo', 'Videojuegos de la colección del MoMA de Nueva York, según Wikidata, por vistas en Wikipedia.', por(j => j.mus && j.mus.some(m => /Arte Moderno|Modern Art/.test(m)), j => j.vis || 0), j => N(j.vis))}
  ${art('p-im', 'La cantera española', 'Juegos hechos en España, por transversalidad y vistas.', por(j => j.pai.includes(esp), j => j.tr * 1e9 + (j.vis || 0)), j => `${j.tr} de ${NF}`)}
  ${art('p-le', 'Los más universales', 'Los juegos con artículo en más Wikipedias.', por(j => j.wik, j => j.wik), j => N(j.wik))}
  ${art('p-cr', 'Joyas poco leídas', 'Un 85 o más de la crítica y menos vistas que la mitad de los juegos de su periodo.', por(j => j.cri >= 85 && j.p_vis != null && j.p_vis < 50, j => j.cri), j => N(j.cri, 1))}
  ${art('p-wp', 'Pasión hispana', 'Donde más pesa la Wikipedia en español entre las cinco lenguas medidas.', por(j => j.vis >= 6000, pes), j => N(pes(j)) + ' %')}
  ${art('p-pa', 'Los más premiados', 'Premios anotados en Wikidata, que no los recoge todos.', por(j => j.pre.length, j => j.pre.length), j => j.pre.length)}
  ${IM ? art('p-im', 'Famosos por malos', 'Mil votos o más en IMDb y una nota por debajo de 5.', por(j => j.vot >= 1000 && j.not < 5, j => -j.not), j => N(j.not, 1)) : art('p-st', 'Famosos por malos', 'Cinco mil reseñas o más en Steam y menos de la mitad positivas.', por(j => j.res >= 5000 && j.pos < 50, j => -j.pos), j => j.pos + ' %')}</div>`;
}

// ------------------------------------------------------------------ mirada de género
const VENUS = '<svg class="venus" viewBox="0 0 48 64" aria-hidden="true"><circle cx="24" cy="22" r="18.500" fill="none" stroke="currentColor" stroke-width="4.500"/><path d="M24 40v21M15 51h18" fill="none" stroke="currentColor" stroke-width="4.500" stroke-linecap="round"/><g fill="currentColor"><rect x="14.500" y="12" width="4.400" height="10" rx="2.200"/><rect x="19.400" y="10.500" width="4.400" height="11.500" rx="2.200"/><rect x="24.300" y="10.500" width="4.400" height="11.500" rx="2.200"/><rect x="29.200" y="12" width="4.400" height="10" rx="2.200"/><path d="M14.500 20.500h19v4.500c0 3-1.600 4.600-3 6V35h-12v-4c-2.200-1.500-4-3.400-4-6.500z"/></g><path d="M15.500 22.500h9.500a2.200 2.200 0 0 1 0 4.400h-5" fill="none" stroke="var(--papel, #fff)" stroke-width="1.500" stroke-linecap="round"/></svg>';
const papeles = m => [...new Set(m.flatMap(x => x[1]))].sort((a, b) => a - b).map(r => GE.papeles[r].toLowerCase()).join(', ');
const pctG = a => a[0] / (a[0] + a[1] + a[2]) * 100;
/** personas o personajes con sus juegos; f devuelve los índices que tocan a cada juego */
const reparte = (l, f) => { const g = new Map(); l.forEach(j => f(j).forEach(i => g.has(i) ? g.get(i).push(j) : g.set(i, [j]))); return [...g].map(([i, js]) => resumen(js, { i })); };
function tablaG(filas, t, enlace, extra, n = 15) {
  const mv = Math.max(...filas.map(x => x.vis || 0), 1), mn = Math.max(...filas.map(x => x.num), 1);
  return `<div class="tabla-caja tabla-rk${filas.length > n ? ' plegada' : ''}"><table class="ent"><thead><tr><th></th><th>${t}</th><th class="n">Juegos<span class="ud">en el corpus</span></th><th class="n">Top 10 %<span class="ud">juegos</span></th><th class="n pl p-wp">Atención social<span class="ud">Wikipedia, vistas</span></th></tr></thead><tbody>${filas.slice(0, 100).map((x, k) => `<tr${k >= n ? ' class="extra"' : ''}><td class="pos">${k + 1}</td><td class="nom"><span class="l1">${enlace(x)}</span><span class="sub">${extra(x)}</span></td><td class="n">${N(x.num)}${db(x.num / mn * 100)}</td><td class="n">${N(x.top)}${db(x.top / mn * 100)}</td><td class="n p-wp">${N(x.vis)}${db((x.vis || 0) / mv * 100)}</td></tr>`).join('')}</tbody></table></div>${filas.length > n ? `<button class="boton ver-mas">Ver ${Math.min(100, filas.length)}</button>` : ''}`;
}
const masG = () => $$('.ver-mas').forEach(b => b.onclick = () => { b.previousElementSibling.classList.add('abierta'); b.remove(); });
const mejor = x => [...x.js].sort((a, b) => a.i - b.i).slice(0, 2).map(aJ).join(', ');
function genero(P) {
  const base = J.filter(j => (j.wen || j.wes) && (!P.todo || j.tr)), pf = base.filter(j => j.pf), tot = [0, 1, 2, 3].map(i => GE.por_papel.reduce((s, r) => s + r[i], 0)), ord = (a, b) => b.top - a.top || b.num - a.num || (b.vis || 0) - (a.vis || 0);
  const cre = reparte(J.filter(j => j.muj), j => j.muj.map(m => m[0])).sort(ord), her = reparte(J.filter(j => j.per_), j => j.per_).sort((a, b) => b.num - a.num || ord(a, b));
  const a0 = 1984, a1 = 2025, an = Array.from({ length: a1 - a0 + 1 }, (_, i) => a0 + i), cu = t => [t - 1, t, t + 1].reduce((s, y) => { base.forEach(j => { if (j.y === y) { s[0] += j.pf; s[1]++; } }); return s; }, [0, 0]), ser = an.map(t => { const [a, b] = cu(t); return b ? a / b * 100 : 0; }), W = 1080, H = 240, mx = Math.ceil(Math.max(...ser, 5) / 5) * 5, X = t => 40 + (t - a0) / (a1 - a0) * (W - 70), Y = v => H - 26 - v / mx * (H - 50);
  const pp = l => l.length ? l.filter(j => j.tr).length / l.length * 100 : 0, cien = J.filter(j => j.wen || j.wes).slice(0, 100).filter(j => j.pf).length;
  const top = (k, campo) => { const g = agrega(k, pf).sort((a, b) => b.num - a.num).slice(0, 10); return barrasH(g.map(x => [aE(k, x.i), x.num]), 'p-ge'); };
  $('#esc').innerHTML = `<div class="ge-cab">${VENUS}<p class="lede"><b>${cien}</b> de los 100 primeros juegos del ranking tienen alguna protagonista femenina, aunque sea compartida o a elegir. Detrás de la pantalla, solo el <b>${N(pctG(tot), 1)} %</b> de los créditos son de mujeres.</p></div>${ctl(P, [OPTODO])}
  <div class="cifras ge-cifras">${cifra('p-ge', 'Protagonistas', N(pf.length / base.length * 100, 1) + ' %', `${N(pf.length)} juegos`, 'con alguna protagonista femenina')}${cifra('p-ge', 'En la cima', N(pp(J.filter(j => j.pf)), 1) + ' %', 'de ellos llega al top 10 %', `el resto: ${N(pp(J.filter(j => !j.pf && (j.wen || j.wes))), 1)} %`)}${cifra('p-ge', 'Creadoras', N(MUJERES), 'mujeres acreditadas', `en ${N(J.filter(j => j.muj).length)} juegos`)}${cifra('p-ge', 'Dirección', N(pctG(GE.por_papel[0]), 1) + ' %', 'de los créditos son de mujeres')}</div>
  <h2 class="h-esc">Protagonistas en el tiempo</h2><div class="graf-caja"><svg class="grafico" viewBox="0 0 ${W} ${H}">${Array.from({ length: mx / 5 + 1 }, (_, i) => i * 5).map(v => `<line class="guia" x1="40" x2="${W - 30}" y1="${Y(v)}" y2="${Y(v)}"/><text x="34" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}<path d="M${an.map((t, i) => `${X(t).toFixed(1)},${Y(ser[i]).toFixed(1)}`).join('L')}" fill="none" stroke="var(--c-ge)" stroke-width="3"/>${an.map((t, i) => `<circle cx="${X(t)}" cy="${Y(ser[i])}" r="4" fill="var(--c-ge)" data-g="${t}|${N(ser[i], 1)} % con protagonista femenina"/>${t % 5 ? '' : `<text x="${X(t)}" y="${H - 6}" text-anchor="middle">${t}</text>`}`).join('')}</svg></div><p class="sub-esc">Porcentaje de juegos con protagonista femenina, media móvil de tres años. Incluye los juegos en los que la protagonista se elige o comparte el papel, como <i>Skyrim</i> o <i>The Witcher 3</i>.</p>
  <h2 class="h-esc">Detrás de la pantalla</h2><div class="datos-grupos"><div class="dg"><h3>Mujeres por oficio, en %</h3>${barrasH(GE.papeles.map((p, i) => [p, pctG(GE.por_papel[i]) || 0, `${N(pctG(GE.por_papel[i]), 1)} %`]).filter((x, i) => GE.por_papel[i][0] + GE.por_papel[i][1] >= 100).sort((a, b) => b[1] - a[1]), 'p-ge')}</div><div class="dg"><h3>Mujeres por periodo, en %</h3>${barrasH(M.periodos.map((p, i) => [p, pctG(GE.por_periodo[i]) || 0, `${N(pctG(GE.por_periodo[i]), 1)} %`]), 'p-ge')}</div></div>
  <h2 class="h-esc">Las creadoras</h2><p class="sub-ind">Mujeres acreditadas en los juegos del corpus, por juegos en la cima. <a href="#/ranking?tipo=personas&quien=0&min=1">Ver el ranking con todos los filtros</a>.</p>${tablaG(cre, 'Creadora', x => `<a href="#/persona/${D.per[x.i][0]}">${esc(D.per[x.i][1])}</a>`, x => `${papeles(x.js.map(j => j.muj.find(m => m[0] === x.i)))} · ${mejor(x)}`)}
  <h2 class="h-esc">Ellas en la pantalla</h2><p class="sub-ind">Personajes femeninos por número de juegos en los que Wikidata los anota. No siempre son protagonistas.</p>${tablaG(her, 'Personaje', x => `<a href="https://www.wikidata.org/wiki/${D.her[x.i][0]}" target="_blank" rel="noopener">${esc(D.her[x.i][1])}</a>`, mejor)}
  <h2 class="h-esc">Los juegos con protagonista femenina</h2>${tablaJ(J.filter(j => j.pf).slice(0, 15))}<p class="acciones"><a class="boton" style="text-decoration:none" href="#/ranking?mira=pf">Ver el ranking completo</a></p>
  <div class="datos-grupos" style="margin-top:2rem"><div class="dg"><h3>Sagas con más juegos</h3>${top('sagas')}</div><div class="dg"><h3>Compañías con más juegos</h3>${top('companias')}</div></div>
  <div class="notas"><p><span class="notas-et">Cómo se lee</span>El género nunca se deduce del nombre: es el que consta en Wikidata. Faltan muchos créditos (${N(tot[3])} de ${N(tot[0] + tot[1] + tot[2] + tot[3])} no tienen género anotado y quedan fuera de los porcentajes) y Wikidata recoge sobre todo a personas ya conocidas, así que estas cifras miden también qué visibilidad se da a las mujeres. ${tot[2] ? `Constan ${N(tot[2])} créditos de personas con otras identidades. ` : ''}La protagonista femenina sale de las categorías de Wikipedia en inglés y español; que un juego no esté en ellas no prueba que no la tenga.</p></div>`;
  masG();
}
// ------------------------------------------------------------------ portadas: Steam y, si no, la imagen del artículo de Wikipedia
const cacheP = new Map();
function portada(j) {
  if (!cacheP.has(j)) cacheP.set(j, (async () => {
    const st = j.sid && `https://shared.steamstatic.com/store_item_assets/steam/apps/${j.sid}/header.jpg`;
    if (st && await new Promise(r => { const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); i.src = st; })) return { u: st, f: 'Steam', e: 'https://store.steampowered.com/app/' + j.sid };
    for (const [l, t] of [['en', j.wen], ['es', j.wes]]) if (t) try {
      const x = await (await fetch(`https://${l}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(t.replace(/ /g, '_'))}`)).json();
      if (x.thumbnail) return { u: x.thumbnail.source, f: 'Wikipedia', e: `https://${l}.wikipedia.org/wiki/${encodeURIComponent(t)}` };
    } catch { /* sin red o sin artículo */ }
    return null; })());
  return cacheP.get(j);
}
// miniaturas de las tablas: se piden al asomar la fila; las de Wikipedia, de 50 en 50 en una sola consulta
const mp = j => `<a class="mp" data-q="${j.q}" href="${url('juego', j.q)}" tabindex="-1" aria-hidden="true">${ICO.juegos}</a>`;
const cacheM = new Map(); let colaM = new Set(), relojM;
const ponM = (q, u) => { cacheM.set(q, u); if (u) $$(`.mp[data-q="${q}"]`).forEach(x => { x.innerHTML = `<img src="${esc(u)}" alt="">`; }); };
async function wikiM(js, l, campo) {
  const con = js.filter(j => j[campo]), hechos = new Set();
  for (let i = 0; i < con.length; i += 50) try {
    const lote = con.slice(i, i + 50), q = (await (await fetch(`https://${l}.wikipedia.org/w/api.php?` + new URLSearchParams({ action: 'query', format: 'json', formatversion: 2, origin: '*', redirects: 1, prop: 'pageimages', piprop: 'thumbnail', pithumbsize: 250, pilimit: 50, pilicense: 'any', titles: lote.map(j => j[campo]).join('|') }))).json()).query;
    const va = Object.fromEntries([...(q.normalized || []), ...(q.redirects || [])].map(x => [x.from, x.to])), im = Object.fromEntries(q.pages.map(x => [x.title, x.thumbnail?.source]));
    lote.forEach(j => { let t = j[campo]; for (let k = 0; k < 3 && va[t]; k++) t = va[t]; if (im[t]) { hechos.add(j); ponM(j.q, im[t]); } });
  } catch { /* sin red: se queda el icono */ }
  return js.filter(j => !hechos.has(j));
}
async function vaciaM() {
  const js = [...colaM].map(q => POR.juego.get(q)); colaM = new Set(); js.forEach(j => cacheM.set(j.q, null));
  const sin = (await Promise.all(js.map(j => !j.sid ? j : new Promise(r => { const u = `https://shared.steamstatic.com/store_item_assets/steam/apps/${j.sid}/capsule_231x87.jpg`, i = new Image(); i.onload = () => { ponM(j.q, u); r(null); }; i.onerror = () => r(j); i.src = u; })))).filter(Boolean);
  await wikiM(await wikiM(sin, 'en', 'wen'), 'es', 'wes');
}
const asoma = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; asoma.unobserve(e.target); const q = e.target.dataset.q;
  if (cacheM.has(q)) { if (cacheM.get(q)) ponM(q, cacheM.get(q)); return; }
  colaM.add(q); clearTimeout(relojM); relojM = setTimeout(vaciaM, 120); }), { rootMargin: '300px' });
new MutationObserver(() => $$('.mp:not([data-v])').forEach(x => { x.dataset.v = 1; asoma.observe(x); })).observe($('#main'), { childList: true, subtree: true });
const logoP = (i, alto) => D.pla[i][6] ? `<img class="lg-p" loading="lazy" src="https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(D.pla[i][6])}?width=160" alt="${esc(D.pla[i][1])}" title="${esc(D.pla[i][1])}" onerror="this.replaceWith(this.alt)">` : `<span class="lg-t">${esc(D.pla[i][1])}</span>`;

// ------------------------------------------------------------------ indicadores, descargas, acerca
function indicadores() {
  titulo('Indicadores');
  const enT = J.filter(j => j.tr).length, ex = J.find(j => j.t === 'Hollow Knight') || J[20], mediana = k => { const v = J.filter(j => esTop(j, k)).map(j => j[k]).sort((a, b) => a - b); return v[v.length >> 1]; };
  const FI = { vot: 'Número de votos del juego en IMDb. La nota media se enseña aparte y no decide.', vis: `Lecturas de personas (sin robots) del artículo en español, inglés, francés, alemán y japonés, en ${VENTANA}.`, cri: `Media de los agregadores (Metacritic, GameRankings, OpenCritic, CriticDB y Kritikanstvo), que pesan igual: ${N(M.cri_agr)} juegos. Si no hay ninguno, media de las revistas, con tres como mínimo: ${N(M.cri_rev)} juegos.`, ig: 'Posición del juego según cuántos usuarios de IGDB lo han valorado, con cinco como mínimo. Cubre todas las plataformas. Solo se publica el percentil, no los votos.' };
  const h = (n, t) => `<h2 id="ind-${n}"><span class="ac-n">0${n}</span>${t}</h2>`, der = (t, p) => `<div class="der"><h3>${t}</h3><p>${p}</p></div>`;
  const LIM = [IM && ['p-im', 'Público (IMDb)', `Es una web de cine y en inglés: favorece los juegos narrativos y occidentales. ${N(M.enlaces_titulo)} juegos se han enlazado por título y año, porque Wikidata no tenía su identificador.`], ['p-wp', 'Atención social (Wikipedia)', `Solo se mide ${VENTANA}: un estreno, una serie o una noticia de esos meses infla las vistas. Faltan lenguas como el chino, el ruso o el portugués.`], ['p-cr', 'Crítica', `${N(J.length - M.cob.cri)} juegos no tienen nota. Las notas salen de Wikidata y de las tablas de reseñas de Wikipedia en inglés, así que pesa la prensa anglosajona. Donde hay nota de Metacritic y al menos tres revistas, las dos medias casi coinciden desde 2000 (correlación de 0,94) y menos antes (0,72), cuando además abundan los juegos que solo tienen revistas.`], ['p-ig', 'Interés gamer (IGDB)', `IGDB es una base de datos de videojuegos con valoraciones de sus usuarios. ${N(J.length - M.cob.ig)} juegos no tienen dato. Los que también salieron en PC reciben más valoraciones, así que queda algo de ventaja para ellos.`], ['p-st', 'Steam', 'Se enseña, pero no decide la cima: solo cubre los juegos que se venden en su tienda, para PC, y sobre todo los recientes.'], ['p-le', 'Géneros y países', `Son los de Wikidata, con sus errores. El país sale de dos pistas: el de los estudios que desarrollan el juego y el país de origen que Wikidata anota para el juego, que a veces es el de la editora. Si coinciden, cuentan los países comunes (${N(M.pais_via[1])} juegos). Si no, manda el estudio cuando es uno solo, y el país de origen cuando son varios o cuando quien desarrolla es una persona, porque a veces la lista solo trae a los que adaptaron el juego y la nacionalidad no dice dónde se hizo. Si falta una pista, se usa la otra. No cuentan los estudios marcados como adaptación o apoyo. Una persona desarrolladora cuenta con su nacionalidad, y un estudio, con su país cuando salió el juego si Wikidata lo fecha; si no, con el actual. En ${N(M.sin_pais)} juegos no consta.`], ['p-pa', 'El corpus', `Entran juegos ya visibles en Wikipedia${IM ? ' o IMDb' : ''}. No representa todo lo que se ha publicado, y los más recientes han tenido poco tiempo para acumular atención.`]].filter(Boolean);
  $('#main').innerHTML = `<h1>Indicadores</h1><p class="lede ind-lede">${IM ? 'Cuatro' : 'Tres'} fuentes miden la atención que recibe un juego. Nunca se suman: si discrepan, se ve.</p>
  ${h(1, 'Del dato a la cima')}<dl class="datos-lista">${dato('Videojuegos en Wikidata', N(M.wikidata))}${IM ? dato('Videojuegos en IMDb', N(M.imdb)) : ''}${dato('Corpus: con año de salida y artículo en 5 o más Wikipedias' + (IM ? ', o 100 votos o más en IMDb' : ''), N(J.length))}${dato('La cima: en el top 10 % de su periodo en al menos una fuente', `<b>${N(enT)}</b>`)}</dl>
  ${h(2, 'Indicadores clave')}<div class="claves4"><div class="ki-fichas">${FK.map((k, i) => `<div class="ki-ficha ${F[k].c}"><p class="ki-n">KI ${i + 1}</p><h3>${F[k].n}</h3><p class="ki-pl">${F[k].f}</p><p class="ki-que">${FI[k]}</p><dl class="ki-cifras"><div><dt>juegos con dato</dt><dd>${N(M.cob[k])}</dd></div><div><dt>en el top 10 %</dt><dd>${N(M.top[F[k].p])}</dd></div><div><dt>mediana del top 10 % (${F[k].u})</dt><dd>${N(mediana(k), F[k].d)}</dd></div></dl><p class="ki-inc si">Decide la cima</p><a class="ir" href="#/ranking?o=${k}">Ranking →</a></div>`).join('')}
  <div class="ki-ficha p-le"><p class="ki-n">KI ${NF + 1}</p><h3>Alcance lingüístico</h3><p class="ki-pl">Wikipedia</p><p class="ki-que">Número de Wikipedias que tienen artículo sobre el juego.</p><dl class="ki-cifras"><div><dt>lenguas por juego, de media</dt><dd>${N(med(J.map(j => j.wik)), 1)}</dd></div><div><dt>el que más tiene</dt><dd>${MAX.wik}</dd></div></dl><p class="ki-inc">Describe; no decide</p><a class="ir" href="#/ranking?o=wik">Ranking →</a></div></div></div>
  ${h(3, 'Un ejemplo')}<div class="ej"><p class="ej-txt">${aJ(ex)} (${ex.y}) se compara con los juegos salidos en ${M.periodos[ex.per]}. Desde el percentil 90 está en el top 10 %.</p><div class="ej-tabla"><div class="ej-fila ej-cab"><span>Fuente</span><span>Valor bruto</span><span>Se compara con</span><span>Percentil</span><span>¿Top 10 %?</span></div>${FK.map(k => `<div class="ej-fila ${F[k].c}"><span class="ej-pl">${F[k].n}<small class="fte">${F[k].f}</small></span><span class="ej-v"><b>${N(ex[k], F[k].d)}</b> ${F[k].u}</span><span class="ej-i">${N(M.celdas[k][ex.per])} juegos</span><span class="ej-p"><span class="tira"><i class="z"></i><i class="m" style="left:${ex[F[k].p]}%"></i></span><b>P${N(ex[F[k].p], 1)}</b></span><span class="ej-t${esTop(ex, k) ? ' si' : ''}">${esTop(ex, k) ? 'Sí' : 'No'}</span></div>`).join('')}</div><p class="ej-fin">${casillas(ex)} Su transversalidad es ${ex.tr}.</p></div>
  ${h(4, 'Derivados')}<div class="ders">${der('Percentil', 'Posición del juego, de 0 a 100, entre los de su periodo con dato en esa fuente. Los empates comparten el puesto medio. Con menos de 30 juegos no se calcula. En los rankings se recalcula entre los juegos que cumplen los filtros; la cima, en cambio, siempre se decide por periodo.')}${der('Transversalidad', 'De 0 a ' + NF + ': en cuántas fuentes está en el top 10 % de su periodo. Ordena el ranking general. Los empates se ordenan por el percentil medio de las fuentes con dato; con una sola fuente, van detrás.')}${der('PP (top 10 %)', `Porcentaje de los juegos de una saga, compañía, plataforma o país que están en la cima. En todo el corpus es el ${N(enT / J.length * 100, 1)} %.`)}${der('Índice h', 'Una compañía tiene índice h si h de sus juegos tienen al menos h millares de ' + HU + '.')}${der('Crítica − público', IM ? 'Nota de la crítica menos la de IMDb multiplicada por diez. Positivo: gusta más a la crítica. Solo con 50 votos o más.' : 'Nota de la crítica menos el porcentaje de reseñas positivas en Steam. Son escalas distintas: orienta, no mide. Solo con 50 reseñas o más.')}${der('Patrimonio', 'Premios, colecciones de museo y unidades vendidas que anota Wikidata. Está incompleto: sirve para descubrir, no para comparar.')}</div>
  ${h(5, 'Límites')}<div class="lims">${LIM.map(([c, t, p], i) => `<div class="lim ${c}"><p class="lim-n">${i + 1}<span>${t}</span></p><p>${p}</p></div>`).join('')}</div>`;
}
function descargas() {
  titulo('Descargas');
  const FU = [['Wikidata', 'https://www.wikidata.org/wiki/Wikidata:Licensing', 'CC0. Fichas, géneros, países, sagas, premios, ventas y parte de las notas de la crítica.'], ['Reseñas de Wikipedia en inglés', 'https://en.wikipedia.org/wiki/Template:Video_game_reviews', 'CC BY-SA 4.0. Notas de las tablas de reseñas de cada artículo, pasadas a una escala de 0 a 100.'], ['Vistas de Wikipedia', 'https://dumps.wikimedia.org/other/pageview_complete/readme.html', 'CC0. Volcados mensuales de Wikimedia.'], IM && ['IMDb Non-Commercial Datasets', 'https://developer.imdb.com/non-commercial-datasets/', 'Solo uso personal y no comercial. Information courtesy of IMDb (https://www.imdb.com). Used with permission.'], ['IGDB', 'https://www.igdb.com/', 'Percentil según el número de valoraciones de sus usuarios. No se publican los votos ni se incluyen en la descarga.'], ['Steam', 'https://store.steampowered.com/', 'Número de reseñas y porcentaje de positivas, de la API pública de la tienda.'], ['Natural Earth', 'https://www.naturalearthdata.com/', 'Dominio público. Mapa.'], ['Wikimedia Commons', 'https://commons.wikimedia.org/', 'Fotografías y logotipos, cada uno con su licencia.'], ['Imágenes de los juegos', 'https://store.steampowered.com/', 'Se cargan al vuelo desde Steam o desde el artículo de Wikipedia, sin guardarlas aquí. Los derechos son de sus titulares y se muestran solo para identificar cada obra.']].filter(Boolean);
  $('#main').innerHTML = `<h1>Descargas</h1><p class="entrada">El corpus completo en una tabla: ${N(J.length)} juegos con año, géneros, plataformas, compañías, países, sagas e indicadores.</p><p class="acciones"><a class="boton" style="text-decoration:none" href="datos/juegos.csv" download>Descargar juegos.csv</a></p>
  <div class="bloque"><h2>Qué no lleva</h2><p>${IM ? 'Los votos y las notas de IMDb no están en el fichero: su licencia no permite redistribuirlos.' : 'Ni esta web ni el fichero usan votos o notas de IMDb: su licencia no permite redistribuirlos.'} Va el identificador de cada juego (<i>imdb_id</i>)${IM ? '' : ' cuando lo tiene Wikidata'}, que permite cruzarlo con los ficheros oficiales.</p></div>
  <div class="bloque"><h2>Fuentes y licencias</h2><ul class="enlaces-lista">${FU.map(([t, u, d]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a><span class="sub">${d}</span></li>`).join('')}</ul></div>`;
}
function acerca() {
  titulo('Acerca de');
  const CC = 'https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es', en = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`, doi = d => en('https://doi.org/' + d, 'https://doi.org/' + d), ol = l => `<ol>${l.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const SEC = [['equipo', 'Equipo de desarrollo'], ['proyecto', 'En el marco del proyecto LETRAL-IA'], ['ia', 'Declaración de uso de inteligencia artificial'], ['licencia', 'Licencia'], ['citar', 'Cómo citar']];
  const sec = (i, h) => `<section class="ac-sec" id="ac-${SEC[i][0]}"><h2 class="ac-h"><span class="ac-n">0${i + 1}</span>${SEC[i][1]}</h2>${h}</section>`;
  const persona = (ini, n, rol, c) => `<div class="ac-persona"><span class="ac-mono" aria-hidden="true">${ini}</span><div><p class="ac-nombre">${n}</p><p class="ac-rol">${rol}</p><ul class="ac-cargos">${c.map(x => `<li>${x}</li>`).join('')}</ul></div></div>`;
  const cita = (id, t, h) => `<p class="ac-cita-et">${t}</p><div class="ac-cita"><p class="cita" id="${id}">${h}</p><button type="button" class="boton" data-copiar="${id}">Copiar la cita</button></div>`;
  const WEB = 'https://letralia.github.io/letralia-topgames/', AUT = 'Arroyo-Machado, W., Torres-Salinas, D. y Gallego Cuiñas, A. (2026).', ficha = [['Título', 'Tecnologías del escritor: producción, circulación y recepción de la cultura literaria en la era de la inteligencia artificial'], ['Referencia', 'PID2023-152400OB-I00'], ['Investigadores principales', 'Ana Gallego Cuiñas<br>Daniel Torres-Salinas'], ['Equipo de investigación', 'Wenceslao Arroyo-Machado'], ['Institución', 'Universidad de Granada'], ['Financiación', 'MICIU/AEI/10.13039/501100011033 y FEDER, UE']];
  $('#main').innerHTML = `<h1>Acerca de</h1><p class="entrada">Letralia TOPGAMES parte de una idea: los videojuegos son cultura y los datos lo muestran. Enseña los juegos que están en el 10 % superior de su periodo en alguna de las ${NUM} fuentes, con sus sagas, compañías, personas, plataformas y países. Es abierta, no pide registro y dice de dónde sale cada cifra.</p>
  <nav class="ac-indice" aria-label="Acerca de">${SEC.map(([id, t], i) => `<a href="#ac-${id}" data-ir="ac-${id}"><span class="ac-n">0${i + 1}</span>${t}</a>`).join('')}</nav>
  ${sec(0, `<div class="ac-personas ac-resp">${persona('WA', 'Wenceslao Arroyo-Machado', 'Investigador responsable de Letralia TOPGAMES', ['INGENIO (CSIC-Universitat Politècnica de València)', 'Equipo de investigación del proyecto LETRAL-IA', 'Coautor de <i>Cultumetría crítica. Teoría y técnica en la era del dato</i>'])}${persona('DT', 'Daniel Torres-Salinas', 'Profesor Titular del Departamento de Información y Comunicación de la Universidad de Granada', ['Director del grupo de investigación Evaluación de la Ciencia y la Comunicación Científica (EC3)'])}${persona('AG', 'Ana Gallego Cuiñas', 'Catedrática del Departamento de Literatura Española de la Universidad de Granada', ['Directora del Instituto de Estudios Iberoamericanos y Culturas del Sur', 'Directora del grupo de investigación LETRAL'])}</div>
  <p class="ac-nota aviso-exp">Letralia TOPGAMES es una versión beta de investigación, en desarrollo y corrección, y puede contener errores. Es un estudio independiente: no tiene vinculación con IMDb, Wikimedia, Valve, los medios de crítica ni las compañías que aparecen.</p>`)}
  ${sec(1, `<div class="ac-g"><div class="ac-txt"><p>LETRAL-IA es un proyecto de I+D+i de la Universidad de Granada que analiza y cartografía la cultura literaria en español del siglo XXI con herramientas teóricas, sociológicas y computacionales, del big data a la inteligencia artificial.</p><p>TOPGAMES lleva a otro objeto el método de ${en('https://letralia.github.io/letralia-top10/es/index.html', 'Letralia TOP10')}. El videojuego tiene autoría, géneros, sagas, crítica, premios y museos, como el libro o el cine, y depende además de la máquina en la que se juega. Por eso las plataformas tienen aquí su ranking y su ficha. Los indicadores miden atención, no calidad; las reglas y los límites están en <a href="#/indicadores">Indicadores</a>.</p><a class="ac-web" href="https://letralia.eu" target="_blank" rel="noopener"><img src="assets/logo.png" alt=""><span><span class="gris">Web del proyecto</span><b>letralia.eu</b></span></a></div>
  <dl class="ac-ficha">${ficha.map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl></div><h3 class="ac-sub">Marco</h3><ul class="ac-refs"><li>Gallego Cuiñas, A., Torres-Salinas, D. y Arroyo-Machado, W. (2027). <i>Cultumetría crítica. Teoría y técnica en la era del dato</i>. De Gruyter. ${doi('10.1515/9783112226995')}</li><li>Torres-Salinas, D. y Gallego Cuiñas, A. (2026). <i>Atlas cultumétrico de la ficción editada en España, 2001-2025</i> [informe técnico de resultados]. Proyecto LETRAL-IA. Granada. Zenodo. ${doi('10.5281/zenodo.25002350')}</li></ul>`)}
  ${sec(2, `<p class="ac-intro">Letralia TOPGAMES se ha desarrollado con la asistencia de modelos de inteligencia artificial generativa de Anthropic (Claude), utilizados a través de la herramienta Claude Code en diciembre de 2026.</p><div class="ac-ia3"><div class="ac-ia-c ac-ia-1"><h3>Qué hicieron las personas</h3>${ol(['Concebir Letralia TOPGAMES: llevar la cultumetría al videojuego, con las compañías, las plataformas y los países como protagonistas.', 'Aportar el marco: la cultumetría crítica y el modelo de Letralia TOP10.', 'Orientar las fuentes y los filtros, y pedir ampliaciones y correcciones, como la cobertura de la crítica o la mirada de género.', 'Decidir su publicación. El investigador responsable responde del contenido.'])}</div><div class="ac-ia-c ac-ia-2"><h3>En qué ayudó la IA</h3>${ol(['Programar la recogida de los datos, los cálculos y la web.', 'Proponer las reglas concretas: corpus, periodos, umbrales y familias de géneros.', 'Redactar los textos.'])}</div><div class="ac-ia-c ac-ia-3"><h3>Garantías</h3>${ol(['Ninguna cifra procede de un modelo de lenguaje: todas se calculan con scripts a partir de las fuentes.', 'Las fuentes nunca se suman y cada ficha enlaza con su origen.', 'El género de una persona nunca se deduce de su nombre: consta solo si lo dice Wikidata.', 'Los errores heredados de las fuentes no se han corregido uno a uno.'])}</div></div>`)}
  ${sec(3, `<div class="ac-lic"><a class="ac-cc" href="${CC}" target="_blank" rel="noopener"><span>CC</span><b>BY-NC-ND 4.0</b></a><ul class="ac-sellos"><li><span class="ac-sello">BY</span><b>Reconocimiento</b><span>Cita siempre la fuente</span></li><li><span class="ac-sello">NC</span><b>No comercial</b><span>Ningún uso con fines comerciales</span></li><li><span class="ac-sello">ND</span><b>Sin obras derivadas</b><span>Solo se comparte tal como está</span></li></ul></div><p class="ac-intro">Los textos, el diseño y los indicadores propios de Letralia TOPGAMES se publican con la licencia Creative Commons Reconocimiento-NoComercial-SinObraDerivada 4.0 Internacional.</p><p class="ac-sinlucro">Letralia TOPGAMES es un proyecto de investigación sin ánimo de lucro y sin ninguna intención comercial.</p><p class="ac-nota">Los datos de terceros, las imágenes y los logotipos no están cubiertos por esta licencia: conservan la suya, que consta en <a href="#/descargas">Descargas</a>. ${en(CC, 'Texto de la licencia')}.</p>`)}
  ${sec(4, cita('cita-web', 'La plataforma', `${AUT} Letralia TOPGAMES: el videojuego, obra cultural del siglo XXI [plataforma web], versión beta. Proyecto LETRAL-IA, Universidad de Granada. ${en(WEB, WEB)}`) + `<p class="ac-nota">Versión beta, diciembre de 2026. Datos del ${FECHA}.</p>`)}
  <section class="ac-inst"><h2>Instituciones</h2><div class="ac-logos"><a href="https://www.ugr.es" target="_blank" rel="noopener"><img class="lg-ugr" src="assets/logo_ugr.svg" alt="Universidad de Granada"></a><span><img class="lg-letral" src="assets/logo_proyecto_letral.png" alt="Proyecto Letral"></span><span><img class="lg-ec3" src="assets/logo_ec3.png" alt="EC3 investigación"></span></div></section>
  <section class="ac-inst ac-fin"><h2>Financiación</h2><p>Proyecto PID2023-152400OB-I00 financiado por:</p><img src="assets/logo_financiacion.svg" alt="Ministerio de Ciencia, Innovación y Universidades; Cofinanciado por la Unión Europea; Agencia Estatal de Investigación"></section>`;
  $$('[data-ir]').forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.ir).scrollIntoView({ behavior: 'smooth' }); });   // el # es de las rutas
  $$('[data-copiar]').forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(document.getElementById(b.dataset.copiar).textContent); b.textContent = 'Copiada'; } catch { getSelection().selectAllChildren(document.getElementById(b.dataset.copiar)); b.textContent = 'Cita seleccionada'; } setTimeout(() => b.textContent = 'Copiar la cita', 1800); });
}
const nada = () => { titulo('No encontrado'); $('#main').innerHTML = '<h1>No está en el corpus</h1><p class="entrada"><a href="#/">Volver al inicio</a></p>'; };

// ------------------------------------------------------------------ el juego: más o menos
function masMenos() {
  titulo('Más o menos');
  const Q = [...(IM ? [['vot', '¿Cuál tiene más votos en IMDb?']] : []), ['vis', `¿Cuál se ha leído más en Wikipedia (${VENTANA})?`], ['cri', '¿Cuál prefiere la crítica?'], ['res', '¿Cuál tiene más reseñas en Steam?'], ['wik', '¿Cuál tiene artículo en más Wikipedias?'], ['y', '¿Cuál salió antes?']];
  const bolsa = J.filter(j => j[CON] >= (IM ? 1500 : 15000) && j.tr), az = l => l[Math.floor(Math.random() * l.length)]; let racha = 0, rec = 0;
  try { rec = +localStorage.getItem('tg-record') || 0; } catch { /* sin almacenamiento */ }
  function ronda() {
    const [k, t] = az(Q), l = bolsa.filter(j => j[k] != null), facil = racha < 5;
    const vale = (a, b) => k === 'cri' ? Math.abs(a.cri - b.cri) >= (facil ? 8 : 3) : k === 'y' ? Math.abs(a.y - b.y) >= (facil ? 5 : 1) : Math.max(a[k], b[k]) / Math.min(a[k], b[k]) >= (facil ? 1.6 : racha < 12 ? 1.25 : 1.05);
    let a, b; do { a = az(l); b = az(l); } while (a === b || !vale(a, b));
    const gana = (k === 'y' ? a.y < b.y : a[k] > b[k]) ? a : b, c = k === 'wik' ? 'p-le' : k === 'y' ? 'p-pa' : F[k].c;
    const carta = j => `<button class="carta ${c}" data-q="${j.q}"><span class="im"></span><span class="t">${esc(j.t)}</span><span class="s">${[j.dev.length ? esc(D.cia[j.dev[0]][1]) : '', k === 'y' ? '' : j.y].filter(Boolean).join(' · ')}</span><span class="r"></span></button>`;
    $('#main').innerHTML = `<p class="tipo">El juego</p><h1>Más o menos</h1><p class="entrada">Dos juegos de la cima y una pregunta. Un fallo y la racha vuelve a cero.</p><div class="marcador"><div><b>${racha}</b>racha</div><div><b>${rec}</b>récord</div></div><h2>${t}</h2><div class="duelo">${carta(a)}<span class="vs">o</span>${carta(b)}</div><p id="fin" aria-live="polite"></p>`;
    $$('.carta').forEach(x => portada(POR.juego.get(x.dataset.q)).then(p => { if (p) $('.im', x).innerHTML = `<img src="${esc(p.u)}" alt="">`; }));
    $$('.carta').forEach(x => x.onclick = () => {
      const bien = x.dataset.q === gana.q, antes = racha; racha = bien ? racha + 1 : 0;
      $$('.carta').forEach(y => { const j = POR.juego.get(y.dataset.q); y.disabled = true; $('.r', y).textContent = k === 'y' ? j.y : N(j[k], k === 'cri' ? 1 : 0); if (j !== gana) y.classList.add('mal'); });
      if (racha > rec) { rec = racha; try { localStorage.setItem('tg-record', rec); } catch { /* sin almacenamiento */ } }
      $('#fin').innerHTML = `${bien ? '<b>Bien.</b>' : `<b>No: era ${esc(gana.t)}.</b>${antes ? ` Racha de ${antes}.` : ''}`} <button class="boton" id="sig">${bien ? 'Siguiente' : 'Otra vez'}</button> <a href="${url('juego', gana.q)}" style="margin-left:.8rem">Ficha de ${esc(gana.t)}</a>`; $('#sig').onclick = ronda; $('#sig').focus();
    });
  }
  ronda();
}

// ------------------------------------------------------------------ rutas y globo
const globo = document.createElement('div'); globo.className = 'globo'; globo.hidden = true; document.body.append(globo);
let enG = null, reloj = 0;
const situa = e => { globo.style.left = Math.min(e.clientX + 14, innerWidth - globo.offsetWidth - 8) + 'px'; globo.style.top = Math.max(8, Math.min(e.clientY + 14, innerHeight - globo.offsetHeight - 8)) + 'px'; };
/** al pasar por el nombre de un juego, su imagen y los logos de sus plataformas */
function globoJuego(a, e) {
  if (!a) { enG = null; clearTimeout(reloj); globo.hidden = true; return; }
  if (a === enG) { if (!globo.hidden) situa(e); return; }
  enG = a; globo.hidden = true; clearTimeout(reloj); const j = POR.juego.get(a.getAttribute('href').split('/')[2]); if (!j) return;
  reloj = setTimeout(async () => { const p = await portada(j); if (enG !== a || !p) return; globo.classList.add('con-p');
    globo.innerHTML = `<img class="g-p" src="${esc(p.u)}" alt=""><b>${esc(j.t)}</b>${j.y}<div class="logos-p">${j.pla.slice(0, 5).map(i => logoP(i)).join('')}</div>`; globo.hidden = false; situa(e); $('.g-p', globo).onload = () => situa(e); }, 220);
}
document.addEventListener('mousemove', e => {
  const ej = e.pointerType !== 'touch' && e.target.closest?.('a[href^="#/juego/"]:not(svg a)'), t = e.target.closest?.('[data-g]');
  if (!t) { globoJuego(ej, e); return; }
  enG = null; globo.classList.remove('con-p');
  const [a, b] = t.dataset.g.split('|'); globo.innerHTML = `<b>${esc(a)}</b>${esc(b)}`; globo.hidden = false;
  globo.style.left = Math.min(e.clientX + 14, innerWidth - globo.offsetWidth - 8) + 'px'; globo.style.top = Math.min(e.clientY + 14, innerHeight - globo.offsetHeight - 8) + 'px';
});
function ruta() {
  const [c, q = ''] = location.hash.replace(/^#\/?/, '').split('?'), [a = '', b = ''] = c.split('/'), P = Object.fromEntries(new URLSearchParams(q)), uno = Object.entries(ENT).find(([, e]) => e.uno === a);
  globo.hidden = true; enG = null; clearTimeout(reloj); cabecera(a === 'juego' || uno ? 'ranking' : a);
  const R = { '': inicio, ranking: () => ranking(P), ver: () => ver(b, P), juego: () => juego(b), genero: () => ver('genero', P), indicadores, descargas, acerca, 'mas-o-menos': masMenos };
  if (uno) entidad(uno[0], b); else (R[a] || nada)(); scrollTo(0, 0);
}
// ------------------------------------------------------------------ secreto: el código Konami
const KONAMI = 'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a'.split(' '); let van = [], toques = [];
function invasores() {
  const ya = () => window.INVASORES(J.filter(j => j.tr && j.t.length < 34).map(j => ({ t: j.t, y: j.y, q: j.q })), FK.map(k => ({ vis: '#b06cff', cri: '#19c96a', ig: '#5b8cff' }[k] || F[k].col)));
  if (window.INVASORES) return ya();
  const s = document.createElement('script'); s.src = 'assets/konami.js'; s.onload = ya; document.head.append(s);
}
addEventListener('keydown', e => {
  if (e.target.closest?.('input, select, textarea') || $('.inv')) return;
  van = [...van, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI.length);
  if (van.join() === KONAMI.join()) { van = []; e.preventDefault(); invasores(); } });
$('.pie').addEventListener('click', e => { toques = [...toques.filter(t => e.timeStamp - t < 2500), e.timeStamp]; if (toques.length >= 5) { toques = []; invasores(); } });
document.addEventListener('click', e => $$('.multi[open]').forEach(m => { if (!m.contains(e.target)) m.open = false; }));
addEventListener('hashchange', ruta); ruta();
})();
