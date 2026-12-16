/* Letralia TOPGAMES · secreto: ↑ ↑ ↓ ↓ ← → ← → B A (en el móvil, cinco toques en el pie). Marcianitos con juegos de la cima.
   window.INVASORES(juegos, colores): juegos = [{ t, y, q }]. Se carga solo al acertar el código. */
window.INVASORES = (juegos, colores) => {
'use strict';
if (document.querySelector('.inv')) return;
const W = 480, H = 560, antes = document.activeElement, caja = document.createElement('div');
caja.className = 'inv'; caja.setAttribute('role', 'dialog'); caja.setAttribute('aria-modal', 'true'); caja.setAttribute('aria-label', 'Invasores: juego secreto');
caja.innerHTML = `<div class="inv-m"><canvas width="${W * 2}" height="${H * 2}" tabindex="0" aria-label="Marcianitos: flechas para moverte, espacio para disparar, Escape para salir"></canvas>
<div class="inv-t"><button data-b="izq" aria-label="Izquierda">◀</button><button data-b="fuego" aria-label="Disparar">●</button><button data-b="der" aria-label="Derecha">▶</button></div>
<p class="inv-p"><span>← → mover · espacio disparar · P pausa</span><button class="inv-x">Salir (Esc)</button></p><p class="inv-f" aria-live="polite"></p></div>`;
document.body.append(caja); const scroll = document.body.style.overflow; document.body.style.overflow = 'hidden';
const cv = caja.querySelector('canvas'), g = cv.getContext('2d'), fin = caja.querySelector('.inv-f'); g.scale(2, 2); cv.focus();

// naves de 11 × 8, dibujadas a mano; dos posturas cada una
const DIB = [
  ['...#...#...|..#######..|.##.###.##.|###########|#.#######.#|#.#.....#.#|...##.##...|..#.....#..', '.#.......#.|..#######..|.##.###.##.|###########|..#######..|..#.....#..|.##.....##.|#.........#'],
  ['....###....|..#######..|.#########.|##..###..##|###########|..##...##..|.##..#..##.|#..#...#..#', '....###....|..#######..|.#########.|##..###..##|###########|...##.##...|..#..#..#..|.#.#...#.#.'],
  ['.....#.....|....###....|..#######..|.##.###.##.|.#########.|...#.#.#...|..#.....#..|.#.#...#.#.', '.....#.....|....###....|..#######..|.##.###.##.|.#########.|..#.#.#.#..|.#.......#.|..#.....#..']].map(p => p.map(d => d.split('|')));
const NAVE = ['.....#.....', '....###....', '....###....', '.####.####.', '###########', '##.#####.##', '#...###...#'];
const pinta = (d, x, y, p, c) => { g.fillStyle = c; d.forEach((f, j) => [...f].forEach((k, i) => { if (k === '#') g.fillRect(Math.round(x + i * p), Math.round(y + j * p), p + 0.3, p + 0.3); })); };
const az = l => l[Math.floor(Math.random() * l.length)], T = {}, estrellas = Array.from({ length: 60 }, () => [Math.random() * W, Math.random() * H, 0.2 + Math.random() * 0.8]);
let rec = 0; try { rec = +localStorage.getItem('tg-invasores') || 0; } catch { /* sin almacenamiento */ }
let nx, vidas, puntos, ola, inv, dir, bal, ene, txt, caidos, est, t0, espera, inmune, paso, vivo = true, raf;

function formacion() {
  inv = []; dir = 1; bal = []; ene = []; paso = 0;
  for (let f = 0; f < 5; f++) for (let c = 0; c < 8; c++) inv.push({ x: 46 + c * 46, y: 70 + f * 36 + Math.min(ola - 1, 4) * 14, f, j: az(juegos), c: colores[f % colores.length] });
}
function nueva() { nx = W / 2; vidas = 3; puntos = 0; ola = 1; txt = []; caidos = []; est = 'juego'; espera = 0; inmune = 0; fin.innerHTML = ''; formacion(); }
function acaba() {
  est = 'fin'; if (puntos > rec) { rec = puntos; try { localStorage.setItem('tg-invasores', rec); } catch { /* sin almacenamiento */ } }
  fin.textContent = caidos.length ? 'Últimos derribados: ' : '';
  caidos.slice(-4).reverse().forEach((j, i) => { const a = document.createElement('a'); a.href = '#/juego/' + j.q; a.textContent = `${j.t} (${j.y})`; a.onclick = cierra; if (i) fin.append(' · '); fin.append(a); });
}
function mueve(dt) {
  if (T.izq) nx -= 260 * dt; if (T.der) nx += 260 * dt; nx = Math.max(20, Math.min(W - 20, nx)); espera -= dt; inmune -= dt;
  if (T.fuego && espera <= 0 && bal.length < 3) { bal.push({ x: nx, y: H - 52 }); espera = 0.28; }
  const v = (16 + ola * 5) * (1 + (40 - inv.length) / 11) * dt; let borde = false; paso += v;
  inv.forEach(a => { a.x += v * dir; if (a.x < 18 || a.x > W - 18) borde = true; });
  if (borde) { dir *= -1; inv.forEach(a => { a.x += v * dir * 2; a.y += 11; }); }
  if (inv.length && Math.random() < dt * (0.55 + ola * 0.2)) { const a = az(inv), b = inv.filter(z => Math.abs(z.x - a.x) < 12).sort((p, q) => q.y - p.y)[0] || a; ene.push({ x: b.x, y: b.y + 12 }); }
  bal.forEach(b => b.y -= 430 * dt); ene.forEach(b => b.y += (150 + ola * 14) * dt); txt.forEach(x => { x.y -= 24 * dt; x.v -= dt; });
  for (const b of bal) { const a = inv.find(z => Math.abs(z.x - b.x) < 16 && Math.abs(z.y - b.y) < 13);
    if (a) { inv.splice(inv.indexOf(a), 1); b.y = -99; puntos += (5 - a.f) * 10; caidos.push(a.j); txt.push({ x: a.x, y: a.y, t: `${a.j.t}, ${a.j.y}`, c: a.c, v: 1.5 }); } }
  if (inmune <= 0) for (const b of ene) if (Math.abs(b.x - nx) < 16 && b.y > H - 48 && b.y < H - 22) { b.y = H + 99; vidas--; inmune = 1.6; if (vidas <= 0) return acaba(); break; }
  bal = bal.filter(b => b.y > 0); ene = ene.filter(b => b.y < H); txt = txt.filter(x => x.v > 0);
  if (inv.some(a => a.y > H - 62)) return acaba();
  if (!inv.length) { ola++; formacion(); }
}
function dibuja() {
  g.fillStyle = '#0b0b0f'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; estrellas.forEach(([x, y, a]) => { g.globalAlpha = a * 0.5; g.fillRect(x, y, 1.4, 1.4); }); g.globalAlpha = 1;
  g.font = '600 15px "EB Garamond", serif'; g.textAlign = 'left'; g.fillText(`Puntos ${puntos}`, 14, 24); g.textAlign = 'center'; g.fillText(`Oleada ${ola}`, W / 2, 24); g.textAlign = 'right'; g.fillText(`Récord ${Math.max(rec, puntos)}`, W - 14, 24);
  for (let i = 0; i < vidas; i++) pinta(NAVE, 14 + i * 28, 34, 1.8, '#d61d57');
  inv.forEach(a => pinta(DIB[a.f % 3][Math.floor(paso / 14) % 2], a.x - 13.75, a.y - 10, 2.5, a.c));
  if (est !== 'fin' && (inmune <= 0 || Math.floor(inmune * 8) % 2)) pinta(NAVE, nx - 16.5, H - 46, 3, '#d61d57');
  g.fillStyle = '#fff'; bal.forEach(b => g.fillRect(b.x - 1.5, b.y - 6, 3, 11)); g.fillStyle = '#ffb000'; ene.forEach(b => g.fillRect(b.x - 1.5, b.y - 5, 3, 10));
  g.font = '600 14px "EB Garamond", serif'; g.textAlign = 'center'; txt.forEach(x => { g.globalAlpha = Math.min(1, x.v); g.fillStyle = '#fff'; const w = g.measureText(x.t).width / 2 + 6; g.fillText(x.t, Math.max(w, Math.min(W - w, x.x)), x.y); }); g.globalAlpha = 1;
  if (est !== 'juego') { g.fillStyle = 'rgba(11,11,15,.78)'; g.fillRect(0, H / 2 - 70, W, 130); g.fillStyle = '#fff'; g.font = '800 26px Unbounded, sans-serif'; g.fillText(est === 'fin' ? 'GAME OVER' : 'PAUSA', W / 2, H / 2 - 18); g.font = '18px "EB Garamond", serif';
    g.fillText(est === 'fin' ? `${puntos} puntos · ${caidos.length} juegos derribados` : 'P para seguir', W / 2, H / 2 + 12); if (est === 'fin') g.fillText('Intro o ● para otra partida', W / 2, H / 2 + 38); }
}
function bucle(t) { if (!vivo) return; const dt = Math.min(0.04, (t - (t0 ?? t)) / 1000); t0 = t; if (est === 'juego') mueve(dt); dibuja(); raf = requestAnimationFrame(bucle); }
const TEC = { ArrowLeft: 'izq', a: 'izq', ArrowRight: 'der', d: 'der', ' ': 'fuego', ArrowUp: 'fuego' };
function tecla(e) {
  const baja = e.type === 'keydown', k = TEC[e.key] || TEC[e.key.toLowerCase()];
  if (baja && e.key === 'Escape') { e.preventDefault(); return cierra(); }
  if (e.target.closest?.('button, a') && (e.key === ' ' || e.key === 'Enter')) return;          // los botones, con el teclado
  if (baja && !e.repeat && e.key === 'Enter' && est === 'fin') { e.preventDefault(); return nueva(); }
  if (baja && !e.repeat && e.key.toLowerCase() === 'p' && est !== 'fin') est = est === 'pausa' ? 'juego' : 'pausa';
  if (k) { e.preventDefault(); T[k] = baja; }
}
const oculta = () => { if (document.hidden && est === 'juego') est = 'pausa'; };
function cierra() { vivo = false; cancelAnimationFrame(raf); removeEventListener('keydown', tecla); removeEventListener('keyup', tecla); document.removeEventListener('visibilitychange', oculta); document.body.style.overflow = scroll; caja.remove(); antes?.focus?.(); }
addEventListener('keydown', tecla); addEventListener('keyup', tecla); document.addEventListener('visibilitychange', oculta);
caja.querySelector('.inv-x').onclick = cierra;
caja.querySelectorAll('.inv-t button').forEach(b => { const k = b.dataset.b; b.onpointerdown = e => { e.preventDefault(); if (k === 'fuego' && est === 'fin') return nueva(); if (est === 'pausa') est = 'juego'; T[k] = true; }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => T[k] = false; b.oncontextmenu = e => e.preventDefault(); });
nueva(); raf = requestAnimationFrame(bucle);
};
