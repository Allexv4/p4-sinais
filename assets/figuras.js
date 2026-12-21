/* Desenhos: sinal digital em hastes, fita da convolução, plano complexo (α, ω), diagramas de blocos e painel da ED1. */
(function (g) {
  'use strict';
  const COR = { azul: '#2456c9', verm: '#c8372d' };
  const fmt = x => String(x).replace('-', '−'); // decimais com ponto, como nas provas e nas apostilas

  /* <div data-sinal='{"v":[2,-1,3],"o":1,"nome":"f(k)","cor":"azul","de":-3,"ate":3}'></div>  (o = posição da origem, contando de 0) */
  function sinal(el) {
    const c = JSON.parse(el.dataset.sinal), o = c.o || 0;
    const de = c.de !== undefined ? c.de : -o - 1, ate = c.ate !== undefined ? c.ate : c.v.length - o;
    const val = k => (c.v[k + o] === undefined ? 0 : c.v[k + o]);
    const W = c.w || 560, H = c.h || 210, mx = 30, topo = 34, base = H - 34;
    const ks = []; for (let k = de; k <= ate; k++) ks.push(k);
    const alto = Math.max(1, ...ks.map(val)), baixo = Math.min(0, ...ks.map(val));
    const folga = baixo < 0 ? 20 : 6;
    const y = v => topo + (alto - v) * (base - folga - topo) / (alto - baixo);
    const x = k => mx + (k - de + .5) * (W - 2 * mx) / ks.length;
    const cor = COR[c.cor || 'azul'];
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${c.nome}: ${ks.map(k => `k=${k}, valor ${val(k)}`).join('; ')}" font-family="Inter V, sans-serif">`;
    s += `<text x="4" y="16" font-size="15" font-weight="600" fill="#1a2330">${c.nome}</text>`;
    s += `<line x1="${mx - 14}" x2="${W - 10}" y1="${y(0)}" y2="${y(0)}" stroke="#8a94a3" stroke-width="1.5"/>`;
    ks.forEach(k => {
      const v = val(k);
      if (k === 0) s += `<rect x="${x(k) - 13}" y="${H - 25}" width="26" height="21" rx="3" fill="#ffe98a"/>`;
      s += `<text x="${x(k)}" y="${H - 9}" font-size="14" text-anchor="middle" fill="#566273">${fmt(k)}</text>`;
      if (v) s += `<line x1="${x(k)}" x2="${x(k)}" y1="${y(0)}" y2="${y(v)}" stroke="${cor}" stroke-width="2.5"/>`;
      s += `<circle cx="${x(k)}" cy="${y(v)}" r="${v ? 5 : 3.5}" fill="${v ? cor : '#8a94a3'}"><title>k = ${fmt(k)}: ${fmt(v)}</title></circle>`;
      if (v) s += `<text x="${x(k)}" y="${v > 0 ? y(v) - 10 : y(v) + 19}" font-size="14" font-weight="600" text-anchor="middle" fill="#1a2330">${fmt(v)}</text>`;
    });
    s += `<text x="${W - 12}" y="${H - 9}" font-size="14" font-style="italic" fill="#566273">k</text></svg>`;
    el.innerHTML = s;
  }

  /* <div data-fita='{"u":[..],"ou":1,"h":[..],"oh":1,"k":2}'></div> */
  function fita(el) {
    const c = JSON.parse(el.dataset.fita);
    const u0 = -c.ou, u1 = c.u.length - 1 - c.ou, h0 = -c.oh, h1 = c.h.length - 1 - c.oh;
    const kmin = u0 + h0 - 1, kmax = u1 + h1 + 1, n0 = u0 - 2, n1 = u1 + 2;
    const U = n => (n >= u0 && n <= u1 ? c.u[n + c.ou] : null), Hh = i => (i >= h0 && i <= h1 ? c.h[i + c.oh] : null);
    el.innerHTML = `<div class="acoes"><label>k = <output></output></label><input type="range" min="${kmin}" max="${kmax}" value="${c.k}" aria-label="valor de k"></div><div class="rola"><table class="sinal"></table></div><div class="conta" aria-live="polite"></div>`;
    const r = el.querySelector('input'), t = el.querySelector('table'), out = el.querySelector('output'), cta = el.querySelector('.conta');
    const p = x => (x < 0 ? `(${fmt(x)})` : fmt(x));
    const pinta = () => {
      const k = +r.value, ns = []; for (let n = n0; n <= n1; n++) ns.push(n);
      out.textContent = fmt(k);
      const par = ns.filter(n => U(n) !== null && Hh(k - n) !== null);
      const cel = (v, cl, n) => `<td class="${v === null ? 'nada' : cl}">${v === null ? '0' : fmt(v)}</td>`;
      t.innerHTML = `<tr><th>n</th>${ns.map(n => `<th${n === 0 ? ' class="o"' : ''}>${fmt(n)}</th>`).join('')}</tr>` +
        `<tr><td>u(n)</td>${ns.map(n => cel(U(n), 'u', n)).join('')}</tr>` +
        `<tr><td>k − n</td>${ns.map(n => `<td class="nada">${fmt(k - n)}</td>`).join('')}</tr>` +
        `<tr><td>h(k − n)</td>${ns.map(n => cel(Hh(k - n), 'h', n)).join('')}</tr>` +
        `<tr class="soma"><td>produto</td>${ns.map(n => `<td${par.includes(n) ? '' : ' class="nada"'}>${fmt((U(n) || 0) * (Hh(k - n) || 0) || 0)}</td>`).join('')}</tr>`;
      const tot = par.reduce((s, n) => s + U(n) * Hh(k - n), 0);
      cta.innerHTML = `(u ∗ h)(${fmt(k)}) = ${par.length ? par.map(n => `${p(U(n))}·${p(Hh(k - n))}`).join(' + ') : '0'} = <strong>${fmt(tot)}</strong>`;
    };
    r.oninput = pinta; pinta();
  }

  /* <div data-plano></div>: escolhe a e φ, mostra α, ω e a linha 8 da tabela */
  const ANG = [['π/6', 30, '\\pi/6'], ['π/4', 45, '\\pi/4'], ['π/3', 60, '\\pi/3'], ['π/2', 90, '\\pi/2'], ['2π/3', 120, '2\\pi/3'], ['3π/4', 135, '3\\pi/4'], ['5π/6', 150, '5\\pi/6']];
  function plano(el) {
    el.innerHTML = `<div class="acoes"><label>a = <output></output> <input type="range" min="1" max="6" value="4" aria-label="valor de a"></label><label>φ = <select aria-label="ângulo">${ANG.map((a, i) => `<option value="${i}"${i === 1 ? ' selected' : ''}>${a[0]} (${a[1]}°)</option>`).join('')}</select></label></div><svg viewBox="0 0 560 300" role="img" aria-label="ponto de raio a e ângulo fi no plano complexo" font-family="Inter V, sans-serif"></svg><div class="conta"></div>`;
    const r = el.querySelector('input'), sel = el.querySelector('select'), sv = el.querySelector('svg'), o = el.querySelector('output'), cta = el.querySelector('.conta');
    const pinta = () => {
      const a = +r.value, [, gr, tx] = ANG[sel.value], f = gr * Math.PI / 180, al = a * Math.cos(f), om = a * Math.sin(f);
      o.textContent = a;
      const E = 40, X = 280, Y = 262, px = X + al * E, py = Y - om * E;
      const arc = `M ${X + 30} ${Y} A 30 30 0 0 0 ${X + 30 * Math.cos(f)} ${Y - 30 * Math.sin(f)}`;
      sv.innerHTML = `<line x1="20" x2="540" y1="${Y}" y2="${Y}" stroke="#8a94a3" stroke-width="1.5"/><line x1="${X}" x2="${X}" y1="10" y2="292" stroke="#8a94a3" stroke-width="1.5"/>` +
        `<text x="516" y="${Y + 20}" font-size="14" fill="#566273">Re</text><text x="${X + 8}" y="20" font-size="14" fill="#566273">Im</text>` +
        `<line x1="${px}" x2="${px}" y1="${Y}" y2="${py}" stroke="#c8372d" stroke-width="2" stroke-dasharray="5 4"/><line x1="${X}" x2="${px}" y1="${Y}" y2="${Y}" stroke="#1d7a46" stroke-width="5"/>` +
        `<line x1="${X}" x2="${px}" y1="${Y}" y2="${py}" stroke="#2456c9" stroke-width="2.5"/><path d="${arc}" fill="none" stroke="#1a2330" stroke-width="1.5"/>` +
        `<circle cx="${px}" cy="${py}" r="6" fill="#2456c9"/>` +
        `<text x="${X + 40 * Math.cos(f / 2)}" y="${Y - 40 * Math.sin(f / 2) + 4}" font-size="15" font-weight="600" fill="#1a2330">φ</text>` +
        `<text x="${(X + px) / 2 + (gr <= 90 ? -1 : 1) * 12 * Math.sin(f)}" y="${(Y + py) / 2 - 12 * Math.abs(Math.cos(f)) + 4}" text-anchor="${gr <= 90 ? 'end' : 'start'}" font-size="15" font-weight="600" fill="#1a2330">a = ${a}</text>` +
        (Math.abs(al) > .01 ? `<text x="${(X + px) / 2}" y="${Y + 22}" font-size="15" font-weight="600" text-anchor="middle" fill="#1a2330">α = ${fmt(al.toFixed(3))}</text>` : '') +
        `<text x="${px + (al >= 0 ? 10 : -10)}" y="${(Y + py) / 2 + 12}" font-size="15" font-weight="600" text-anchor="${al >= 0 ? 'start' : 'end'}" fill="#1a2330">ω = ${fmt(om.toFixed(3))}</text>`;
      const A = Math.abs(al).toFixed(3), O = om.toFixed(3);
      const par = Math.abs(al) < .0005 ? 'z^2' : `(z ${al > 0 ? '-' : '+'} ${A})^2`;
      cta.innerHTML = `\\[\\Z\\left[${a === 1 ? '' : a + '^k'}\\sen(k${tx})\\right] = \\frac{${O}\\,z}{${par} + (${O})^2}\\]`;
      g.Curso.formulas(cta);
    };
    r.oninput = pinta; sel.onchange = pinta; pinta();
  }

  /* Diagramas de blocos: <div data-diagrama='{"tipo":"delay","a":"a","b0":"b0","b1":"b1","fios":true}'></div>
     tipos: serie, ganho, somador, atraso, delay (o da prova 2, Q3) e dois (dois delays, lista 2, Q5). b0 sai depois do D, b1 sai antes. esp = espelhado. */
  const T = '#1a2330', VERDE = '#1d7a46';
  const rot = x => (typeof x === 'number' ? fmt(x) : String(x)), sub = x => rot(x).replace(/^([a-z])(\d)$/, '$1<tspan dy="5" font-size="13">$2</tspan>');
  const txt = (x, y, s, o) => { const c = Object.assign({ a: 'middle', f: 18, w: 600, c: T }, o); return `<text x="${x}" y="${y}" font-size="${c.f}" font-weight="${c.w}" text-anchor="${c.a}" fill="${c.c}">${sub(s)}</text>`; };
  function diagrama(el) {
    const c = JSON.parse(el.dataset.diagrama), W = c.tipo === 'delay' ? 640 : c.tipo === 'serie' ? 560 : c.tipo === 'dois' ? 700 : 240, H = c.tipo === 'delay' ? 330 : c.tipo === 'serie' ? 96 : c.tipo === 'dois' ? 362 : 110;
    const X = x => (c.esp ? W - x : x), dir = s => (c.esp ? { d: 'e', e: 'd' }[s] || s : s);
    const fio = (...p) => `<polyline points="${p.map(([x, y]) => `${X(x)},${y}`).join(' ')}" fill="none" stroke="${T}" stroke-width="2"/>`;
    const seta = (x, y, s) => { const q = { d: [-11, -5, -11, 5], e: [11, -5, 11, 5], c: [-5, 11, 5, 11], b: [-5, -11, 5, -11] }[dir(s)], z = X(x); return `<polygon points="${z},${y} ${z + q[0]},${y + q[1]} ${z + q[2]},${y + q[3]}" fill="${T}"/>`; };
    const caixa = (x, y, s, w = 64) => `<rect x="${X(x) - w / 2}" y="${y - 24}" width="${w}" height="48" rx="4" fill="#fff" stroke="${T}" stroke-width="2"/>` + txt(X(x), y + 6, s);
    const mais = (x, y) => `<circle cx="${X(x)}" cy="${y}" r="14" fill="#fff" stroke="${T}" stroke-width="2"/><path d="M${X(x) - 7} ${y}h14M${X(x)} ${y - 7}v14" stroke="${T}" stroke-width="2"/>`;
    const no = (x, y) => `<circle cx="${X(x)}" cy="${y}" r="4" fill="${T}"/>`;
    const tri = (x, y, s) => { const z = X(x), q = { c: `${z - 23},${y + 20} ${z + 23},${y + 20} ${z},${y - 22}`, e: `${z + 20},${y - 23} ${z + 20},${y + 23} ${z - 22},${y}`, d: `${z - 20},${y - 23} ${z - 20},${y + 23} ${z + 22},${y}`, b: `${z - 23},${y - 20} ${z + 23},${y - 20} ${z},${y + 22}` }[dir(s)]; return `<polygon points="${q}" fill="#fff" stroke="${T}" stroke-width="2" stroke-linejoin="round"/>`; };
    const U = { c: COR.azul }; let s = '', diz = '';
    if (c.tipo === 'serie') {
      s = txt(30, 54, 'u', U) + fio([48, 48], [128, 48]) + seta(128, 48, 'd') + caixa(170, 48, 'h1', 84) + fio([212, 48], [308, 48]) + seta(308, 48, 'd') + caixa(350, 48, 'h2', 84) + fio([392, 48], [488, 48]) + seta(488, 48, 'd') + txt(510, 54, 'y');
      diz = 'A entrada u passa pelo bloco h1 e depois pelo bloco h2, e sai y.';
    } else if (c.tipo === 'ganho') { s = txt(26, 60, 'u', U) + fio([44, 54], [98, 54]) + tri(120, 54, 'd') + txt(116, 24, 'K') + fio([142, 54], [194, 54]) + seta(194, 54, 'd') + txt(214, 60, 'y'); diz = 'Ganho K'; }
    else if (c.tipo === 'somador') { s = txt(26, 60, 'u1', U) + fio([44, 54], [106, 54]) + seta(106, 54, 'd') + mais(120, 54) + txt(120, 104, 'u2', U) + fio([120, 90], [120, 69]) + seta(120, 69, 'c') + fio([134, 54], [194, 54]) + seta(194, 54, 'd') + txt(214, 60, 'y'); diz = 'Somador de u1 e u2'; }
    else if (c.tipo === 'dois') {
      // u -> somador -> D -> (x2) -> D -> (x1); b1 e b0 sobem para o somador de y; a1 e a0 descem e voltam para a entrada
      const yM = 190, yT = 50, yB = 330, xS = 130, xA = 360, xB = 590, G = (v, d) => rot(v === undefined ? d : v);
      s = txt(28, yM + 6, 'u', U) + fio([46, yM], [xS - 14, yM]) + seta(xS - 14, yM, 'd') + mais(xS, yM) +
        fio([xS + 14, yM], [218, yM]) + seta(218, yM, 'd') + caixa(250, yM, 'D', 60) + fio([280, yM], [438, yM]) + seta(438, yM, 'd') + caixa(470, yM, 'D', 60) + fio([500, yM], [xB, yM]) +
        fio([xA, yM], [xA, 144]) + seta(xA, 144, 'c') + tri(xA, 122, 'c') + fio([xA, 100], [xA, yT], [xB - 14, yT]) + seta(xB - 14, yT, 'd') +
        fio([xB, yM], [xB, 144]) + seta(xB, 144, 'c') + tri(xB, 122, 'c') + fio([xB, 100], [xB, yT + 14]) + seta(xB, yT + 14, 'c') + mais(xB, yT) +
        fio([xB + 14, yT], [660, yT]) + seta(660, yT, 'd') + txt(680, yT + 6, 'y') +
        fio([xA, yM], [xA, 236]) + seta(xA, 236, 'b') + tri(xA, 258, 'b') + fio([xA, 280], [xA, yB - 14]) + seta(xA, yB - 14, 'b') +
        fio([xB, yM], [xB, 236]) + seta(xB, 236, 'b') + tri(xB, 258, 'b') + fio([xB, 280], [xB, yB], [xA + 14, yB]) + seta(xA + 14, yB, 'e') + mais(xA, yB) +
        fio([xA - 14, yB], [xS, yB], [xS, yM + 14]) + seta(xS, yM + 14, 'c') + no(xA, yM) + no(xB, yM) +
        txt(xA - 30, 130, G(c.b1, 'b1'), { a: 'end' }) + txt(xB + 30, 130, G(c.b0, 'b0'), { a: 'start' }) + txt(xA - 30, 258, G(c.a1, 'a1'), { a: 'end' }) + txt(xB + 30, 258, G(c.a0, 'a0'), { a: 'start' }) +
        txt(396, yM - 12, 'x2', { w: 500 }) + txt(xB + 14, yM + 6, 'x1', { a: 'start', w: 500 });
      if (c.fios) s += txt(182, yM + 30, 'x(k+2)', { c: VERDE, f: 16 }) + txt(404, yM + 30, 'x(k+1)', { c: VERDE, f: 16 }) + txt(546, yM + 30, 'x(k)', { c: VERDE, f: 16 });
      diz = 'A entrada u passa por um somador e por dois delays em seguida. O fio entre os delays se chama x2 e o fio depois do segundo delay se chama x1. ' +
        `x2 sobe pelo ganho ${G(c.b1, 'b1')} e x1 pelo ganho ${G(c.b0, 'b0')}; os dois são somados e formam y. x2 desce pelo ganho ${G(c.a1, 'a1')} e x1 pelo ganho ${G(c.a0, 'a0')}; os dois são somados e voltam ao somador da entrada.`;
    }
    else if (c.tipo === 'atraso') { s = txt(26, 60, 'u', U) + fio([44, 54], [92, 54]) + seta(92, 54, 'd') + caixa(120, 54, 'D', 54) + fio([147, 54], [194, 54]) + seta(194, 54, 'd') + txt(214, 60, 'y'); diz = 'Delay'; }
    else {
      const t0 = c.b0 !== undefined, t1 = c.b1 !== undefined, lado = (x, d, a) => ({ x: X(x) + (c.esp ? -d : d), a: (d > 0) !== !!c.esp ? 'start' : 'end' });
      const g0 = lado(430, 32), g1 = lado(225, -32);
      s = txt(X(28), 196, 'u', U) + fio([46, 190], [116, 190]) + seta(116, 190, 'd') + fio([144, 190], [290, 190]) + seta(290, 190, 'd') + fio([350, 190], [430, 190]);
      s += (t1 ? fio([225, 190], [225, 50], [t0 ? 416 : 590, 50]) + tri(225, 122, 'c') + txt(g1.x, 130, rot(c.b1), { a: g1.a }) + no(225, 190) + (t0 ? seta(416, 50, 'd') : '') : '');
      s += (t0 ? fio([430, 190], [430, t1 ? 64 : 50], ...(t1 ? [] : [[590, 50]])) + tri(430, 122, 'c') + txt(g0.x, 130, rot(c.b0), { a: g0.a }) + (t1 ? seta(430, 64, 'c') + mais(430, 50) + fio([444, 50], [590, 50]) : '') : '');
      s += seta(590, 50, 'd') + txt(X(612), 56, 'y') + fio([430, 190], [430, 285], [130, 285], [130, 204]) + (t0 ? no(430, 190) : '') + tri(290, 285, 'e') + txt(X(290), 325, rot(c.a)) + seta(130, 204, 'c') + mais(130, 190) + caixa(320, 190, 'D', 60);
      if (c.fios) s += txt(X(257), 176, 'x(k+1)', { c: VERDE, f: 16 }) + txt(X(388), 176, 'x(k)', { c: VERDE, f: 16 });
      diz = `A entrada u chega a um somador. A saída do somador entra em um delay D. A saída do D volta ao somador pelo ganho ${rot(c.a)}.` + (t1 ? ` Antes do D sai um fio com o ganho ${rot(c.b1)}.` : '') + (t0 ? ` Depois do D sai um fio com o ganho ${rot(c.b0)}.` : '') + (t0 && t1 ? ' Os dois são somados e formam y.' : ' Esse fio é a saída y.');
    }
    el.innerHTML = `<svg viewBox="0 ${c.tipo === 'delay' ? 26 : 0} ${W} ${c.tipo === 'delay' ? H - 26 : H}" role="img" aria-label="${diz}" font-family="Inter V, sans-serif" style="max-width:${W}px">${s}</svg>`;
  }

  /* <div data-ed1></div>: y(k+1) = a y(k) + u(k), com a, y(0) e a entrada à escolha */
  function painelED1(el) {
    const ops = (v, s) => v.map(x => `<option value="${x}"${x === s ? ' selected' : ''}>${fmt(x)}</option>`).join('');
    el.innerHTML = `<div class="acoes"><label>a = <select data-e="a">${ops([2, 1, 0.5, -0.5, -1, -2], 0.5)}</select></label><label>y(0) = <select data-e="y">${ops([0, 1, 2, 4, 8], 8)}</select></label>` +
      '<label>entrada <select data-e="u"><option value="0">desligada</option><option value="d">impulso δ(k)</option><option value="1">degrau, u(k) = 1</option></select></label></div><div data-e="g"></div><div class="conta" data-e="c" aria-live="polite"></div>';
    const e = n => el.querySelector(`[data-e=${n}]`), p = x => (x < 0 ? `(${fmt(x)})` : fmt(x));
    const pinta = () => {
      const a = +e('a').value, t = e('u').value, u = k => (t === 'd' ? +(k === 0) : +t), y = [+e('y').value], ls = [];
      for (let k = 0; k < 7; k++) { const v = a * y[k] + u(k); if (k < 3) ls.push(`y(${k + 1}) = ${p(a)} · ${p(+y[k].toFixed(3))} + ${u(k)} = <strong>${fmt(+v.toFixed(3))}</strong>`); y.push(v); }
      const g0 = document.createElement('div'); g0.dataset.sinal = JSON.stringify({ v: y.map(x => +x.toFixed(2)), o: 0, nome: 'y(k)', de: 0, ate: 7 });
      sinal(g0); e('g').replaceChildren(g0); e('c').innerHTML = ls.join('<br>');
    };
    el.querySelectorAll('select').forEach(x => { x.onchange = pinta; }); pinta();
  }

  function pinta(el) {
    [['sinal', sinal], ['fita', fita], ['plano', plano], ['diagrama', diagrama], ['ed1', painelED1]].forEach(([n, f]) => el.querySelectorAll(`[data-${n}]`).forEach(x => { if (!x.firstChild) f(x); }));
  }
  g.Figuras = { pinta, iniciar: () => pinta(document) };
})(window);
