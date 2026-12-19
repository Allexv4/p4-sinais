/* Desenhos: sinal digital em hastes, fita da convolução e plano complexo (α, ω). */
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

  g.Figuras = { iniciar() {
    document.querySelectorAll('[data-sinal]').forEach(sinal);
    document.querySelectorAll('[data-fita]').forEach(fita);
    document.querySelectorAll('[data-plano]').forEach(plano);
  } };
})(window);
