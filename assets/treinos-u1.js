/* Treinos da unidade 1: impulsos, conv, expo, senz, fracoes. */
(function (g) {
  'use strict';
  const { num } = g.Curso, S = g.Resolve, { d, i } = S, { TIPOS, campo, corrigeCampos, escolha } = g.Treinos;

  /* ---- soma de impulsos -> vetor (tipo da P1 Q5) ---- */
  TIPOS.impulsos = {
    niveis: ['4 termos', '6 termos, como na prova', 'com buraco no meio'],
    gerar(nv, R) {
      const n = nv === 0 ? 4 : nv === 1 ? 6 : R.int(6, 7), de = nv === 0 ? R.int(-2, -1) : R.int(-3, -1);
      let ks = Array.from({ length: n }, (_, j) => j + de);
      if (nv === 2) { const dentro = ks.slice(1, -1), fora = R.int(0, 1) && dentro.includes(0) ? 0 : R.de(dentro); ks = ks.filter(k => k !== fora); }
      const ts = R.embaralha(ks.map(k0 => ({ k0, c: R.naoZero(-9, 9) }))), { v, o } = S.vetorDe(ts);
      return {
        ts, v, o,
        enun: `<p>Escreva como vetor, sem pular nenhum instante:</p>${d(`u(k) = ${S.impulsos(ts)}`)}<p>Preencha da esquerda para a direita e marque a casa da origem.</p>`,
        campos: '<div class="casas">' + v.map((_, j) => `<div class="casa"><input type="text" aria-label="valor da casa ${j + 1}"><label>origem<br><input type="radio" name="orig" value="${j}" aria-label="origem na casa ${j + 1}"></label></div>`).join('') + '</div>',
        ligar(el) { el.querySelectorAll('input[type=radio]').forEach(r => { r.onchange = () => el.querySelectorAll('.casa').forEach((c, j) => c.classList.toggle('orig', String(j) === r.value)); }); },
        corrigir(el) {
          const inps = [...el.querySelectorAll('input[type=text]')], xs = inps.map(x => num(x.value)), m = el.querySelector('input[type=radio]:checked');
          if (xs.some(isNaN) || !m) return { ok: false, falta: true, msg: 'Preencha todas as casas e marque a origem.' };
          inps.forEach((x, j) => { x.className = xs[j] === v[j] ? 'bom' : 'ruim'; });
          const certos = xs.every((x, j) => x === v[j]), og = +m.value === o;
          if (certos && og) return { ok: true, msg: '' };
          if (certos) return { ok: false, msg: `Os valores estão na ordem certa, mas a origem não. ${0 in S.vetorDe(ts).m ? `Procure o número que acompanha ${i('\\delta(k)')}, sem nada somado ou subtraído.` : `Não há termo ${i('\\delta(k)')}: quanto vale ${i('u(0)')} nesse caso?`}` };
          if (xs.every((x, j) => x === v[v.length - 1 - j])) return { ok: false, msg: `Está de trás para a frente. ${i('\\delta(k + 2)')} fica em ${i('k = -2')}, à esquerda.` };
          return { ok: false, msg: 'Confira as casas em vermelho. Ache o instante de cada termo zerando o parêntese e só depois ordene.' };
        },
        res: () => S.resImpulsos(ts)
      };
    }
  };

  /* ---- convolução em um ponto (tipo da P1 Q2) ---- */
  function sorteiaConv(nv, R) {
    for (;;) {
      const nu = [4, 5, R.int(9, 10)][nv], nh = [3, 5, R.int(9, 10)][nv], lim = nv === 2 ? 20 : 6;
      const ou = nv === 2 ? R.int(0, 2) : R.int(0, 2), oh = nv === 2 ? R.int(1, 4) : R.int(1, 2);
      const sort = n => Array.from({ length: n }, () => (R.int(1, 8) === 1 ? 0 : R.naoZero(-lim, lim)));
      const u = sort(nu), h = sort(nh), K = nv === 2 ? R.int(0, 3) : R.int(-1, 3), c = S.conv(u, ou, h, oh, K);
      const curta = c.ls.filter(l => l.n >= 0 && l.n <= K).reduce((s, l) => s + l.p, 0), prim = S.conv(u, 0, h, 0, K).v;
      const cheios = c.ls.filter(l => l.p).length;
      if (cheios < (nv === 0 ? 2 : 3) || cheios > 6 || c.v === curta || c.v === prim || u[0] === 0 && ou > 0 || h[0] === 0) continue;
      return { u, ou, h, oh, K, ...c, curta, prim };
    }
  }
  TIPOS.conv = {
    niveis: ['tabela guiada', 'vetores curtos', 'vetores longos, como na prova'],
    gerar(nv, R) {
      const q = sorteiaConv(nv, R), { u, ou, h, oh, K, v } = q, Hh = m => (h[m + oh] === undefined ? 0 : h[m + oh]);
      const enun = `<p>Calcule ${i(`(u * h)(${K})`)}. O negrito é a origem; o que não aparece vale 0.</p>${d(`u = ${S.vet(u, ou)}`)}${d(`h = ${S.vet(h, oh)}`)}`;
      const dicaV = x => {
        if (x === q.curta) return `Esse é o resultado da soma só de ${i('n = 0')} até ${i(`n = ${K}`)}. Aqui há valores antes da origem, então faltaram termos.`;
        if (x === q.prim) return 'Você contou o primeiro número de cada vetor como k = 0. Refaça a régua a partir do negrito.';
        if (x === u.reduce((s, y, p) => s + y * Hh(p - ou), 0)) return `Você multiplicou ${i('u(n)')} por ${i('h(n)')}. O índice de ${i('h')} é ${i('k - n')}: ele anda para trás.`;
        for (const z of [-1, 1]) if (x === S.conv(u, ou, h, oh, K + z).v) return `Esse é o valor em ${i(`k = ${K + z}`)}. Confira a régua de índices: alguma origem está uma casa fora.`;
        return `Em cada produto, os índices de ${i('u')} e ${i('h')} precisam somar ${i(K)}. Confira também os sinais.`;
      };
      const ult = { id: 'v', r: v, dica: dicaV, nome: 'a soma' };
      if (nv > 0) return { ...q, enun, campos: `<div class="campos">${campo('v', i(`(u * h)(${K}) =`))}</div>`, corrigir: el => corrigeCampos(el, [ult]), res: () => S.resConv(u, ou, h, oh, K) };
      const ns = u.map((_, p) => p - ou), cs = [];
      const cel = (id, r, dica) => { cs.push({ id, r, dica: () => dica }); return `<td><input type="text" data-c="${id}" aria-label="${id}"></td>`; };
      const campos = `<p>Uma linha para cada ${i('n')} de ${i('u')}. Se o índice ${i('k - n')} cair fora de ${i('h')}, escreva 0.</p><div class="rola"><table class="num"><tr><th>${i('n')}</th><th>${i('u(n)')}</th><th>${i(`${K} - n`)}</th><th>${i(`h(${K} - n)`)}</th><th>produto</th></tr>` +
        ns.map((n, p) => `<tr><td>${i(n)}</td><td class="u">${i(u[p])}</td>${cel('m' + p, K - n, `O índice é ${i(`${K} - n`)} com ${i(`n = ${n}`)}.`)}${cel('h' + p, Hh(K - n), `Procure ${i(`h(${K - n})`)} na régua de ${i('h')}, contando a partir do negrito.`)}${cel('p' + p, u[p] * Hh(K - n) || 0, `O produto da linha ${i(`n = ${n}`)} é ${i(`u(${n}) \\cdot h(${K - n})`)}.`)}</tr>`).join('') +
        `</table></div><div class="campos">${campo('v', i(`(u * h)(${K}) =`))}</div>`;
      cs.push(ult);
      return { ...q, enun, campos, corrigir: el => corrigeCampos(el, cs), res: () => S.resConv(u, ou, h, oh, K) };
    }
  };

  /* ---- a^k * a^k (tipo da P1 Q1) ---- */
  const FR = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]];
  TIPOS.expo = {
    niveis: ['base inteira, como na prova', 'base negativa ou fração', 'com constantes na frente'],
    gerar(nv, R) {
      let a, A = 1, B = 1;
      if (nv === 1 && R.int(0, 1)) { const [p, q] = R.de(FR); a = { tex: `\\frac{${p}}{${q}}`, v: p / q, den: q, dobro: `\\frac{${2 * p}}{${q}}` }; } else { const x = nv === 1 ? -R.int(2, 7) : R.de([2, 3, 5, 6, 7, 8, 9]); a = { tex: String(x), v: x, den: 1, dobro: String(2 * x) }; }
      if (nv === 2) { A = R.int(2, 5); do { B = R.int(2, 5); } while (A + B === A * B); }
      const b = S.baseTex(a), b2 = S.baseTex({ tex: a.dobro }), c = S.cte(A * B), r = x => i(`(g * h)(k) = ${x}`);
      const soBase = `Ao multiplicar ${i('a^n \\cdot a^{k-n}')} somam-se os expoentes; a base continua a mesma.`, zero = `Teste ${i('k = 0')}: esta expressão dá 0, mas ${i(`(g*h)(0) = g(0)h(0) = ${A * B}`)}.`;
      const alts = [{ h: r(`${c}(k + 1)${b}^k`), certa: true }, { h: r(`${c}k${b}^k`), porque: zero }, { h: r(`${c}(k + 1)${b2}^k`), porque: soBase }, { h: r(`${c}k${b2}^k`), porque: zero }];
      alts.push(nv === 2 ? { h: r(`${A + B} \\cdot (k + 1)${b}^k`), porque: `As constantes se multiplicam, porque cada termo da soma é um produto ${i('g(n)h(k-n)')}.` } : { h: r(`${b}^k`), porque: `Teste ${i('k = 1')}: ${i('g(0)h(1) + g(1)h(0)')} tem dois termos iguais, não um.` });
      const sg = x => `${S.cte(x)}${b}^k`;
      const en = A === B ? d(`g(k) = h(k) = ${sg(A)}`) : d(`g(k) = ${sg(A)} \\qquad h(k) = ${sg(B)}`);
      return { a, A, B, enun: `<p>Para ${i('k \\ge 0')}, e com os dois sinais nulos para ${i('k < 0')}:</p>${en}<p>Obtenha ${i('(g * h)(k)')} para ${i('k \\ge 0')}.</p>`, ...escolha(R.embaralha(alts)), res: () => S.resExpo(a, A, B) };
    }
  };

  /* ---- transformada de a^k sen / cos (tipo da P1 Q4) ---- */
  TIPOS.senz = {
    niveis: ['só seno, como na prova', 'seno ou cosseno', 'ângulo maior que π/2'],
    gerar(nv, R) {
      const a = R.int(2, 10), gr = nv === 2 ? R.de([120, 135, 150]) : R.de([30, 45, 60]), tipo = nv === 0 ? 'sen' : R.de(['sen', 'cos']);
      const A = S.ANG[gr], { al, om } = S.alfaOmega(a, gr), certo = tipo === 'sen' ? 'w' : 'c';
      const ops = [['w', 'ω z'], ['1', 'z'], ['c', 'z (z − α)'], ['m', 'z (z + α)']];
      return {
        a, gr, tipo, al, om,
        enun: `<p>Obtenha ${i('\\alpha')}, ${i('\\omega')} e o numerador da transformada Z de</p>${d(`f(k) = (${a})^k ${tipo === 'sen' ? '\\sen' : '\\cos'}(k${A.t})`)}<p><small>Dados: ${i(`\\sen(${A.t}) = ${S.f3(A.s)}`)} e ${i(`\\cos(${A.t}) = ${S.f3(A.c)}`)}. O denominador é ${i('(z - \\alpha)^2 + \\omega^2')}.</small></p>`,
        campos: `<div class="campos">${campo('al', i('\\alpha ='))}${campo('om', i('\\omega ='))}<label>numerador <select data-c="num"><option value="">escolha</option>${ops.map(o => `<option value="${o[0]}">${o[1]}</option>`).join('')}</select></label></div>`,
        corrigir(el) {
          const sel = el.querySelector('select').value;
          if (!sel) return { ok: false, falta: true, msg: 'Preencha α, ω e escolha o numerador.' };
          const perto = (x, y) => Math.abs(x - y) < 0.011;
          const r = corrigeCampos(el, [
            { id: 'al', r: al, tol: 0.011, dica: x => (perto(x, om) ? 'Você usou o seno em α. α leva o cosseno: α = a cos φ.' : perto(x, -al) ? 'O sinal de α está trocado: ele segue o sinal do cosseno.' : perto(x, A.c) ? 'Faltou multiplicar o cosseno por a.' : 'α = a cos φ.') },
            { id: 'om', r: om, tol: 0.011, dica: x => (perto(x, al) ? 'Você usou o cosseno em ω. ω leva o seno: ω = a sen φ.' : perto(x, A.s) ? 'Faltou multiplicar o seno por a.' : 'ω = a sen φ.') }]);
          if (!r.ok) return r;
          if (sel === certo) return { ok: true, msg: `Logo ${d(`F(z) = ${tipo === 'sen' ? S.fracSen(al, om) : S.fracCos(al, om)}`)}` };
          return { ok: false, msg: tipo === 'sen' ? 'α e ω estão certos. Para o numerador, use a linha 8: o seno começa em f(0) = 0, então em cima não há z².' : 'α e ω estão certos. Para o numerador, use a linha 9: o cosseno começa em f(0) = 1, então em cima há z².' };
        },
        res: () => S.resSenz(a, gr, tipo)
      };
    }
  };

  /* ---- Z inversa por frações parciais (tipo da P1 Q3) ---- */
  const bom = (...xs) => xs.every(x => Number.isInteger(x) && x !== 0 && Math.abs(x) <= 12);
  function listas() {
    const D = [], U = [], O = [];
    for (let c = 1; c <= 12; c++) for (let x = -3; x <= 5; x++) for (let y = -3; y <= 5; y++) {
      if (!x || !y || x === y) continue;
      for (let m = 1; m <= 3; m++) {
        if (m < 3 && x < y) { const q = { c, m, r: [x, y] }, k = S.dados(q); if (bom(k.A1, k.A2)) D.push(q); }
        if (Math.abs(x) > 4 || Math.abs(y) > 3) continue;
        const q = { c, m, s: x, b: y }, k = S.dados(q);
        if (!bom(k.A, k.B0, k.B1, k.B0 / y)) continue;
        if (y === 1) { if (!(c === 1 && m === 3 && x === 2) && !(c === 4 && m === 3 && x === -1)) U.push(q); } else O.push(q);
      }
    }
    return [D, U, O];
  }
  let L;
  TIPOS.fracoes = {
    niveis: ['raízes distintas', 'raiz repetida em 1, como na prova', 'raiz repetida fora de 1'],
    listas,
    gerar(nv, R) {
      L = L || listas();
      const q = R.de(L[nv]), k = S.dados(q), dup = !q.r;
      const forma = dup ? `\\frac{A}{${S.menos(q.s)}} + \\frac{B_0}{${S.fator(q.b)}^2} + \\frac{B_1}{${S.menos(q.b)}}` : `\\frac{A_1}{${S.menos(q.r[0])}} + \\frac{A_2}{${S.menos(q.r[1])}}`;
      const tr = (nome, r, extra) => ({ nome, r, dica: x => (x === -r ? `${nome} está com o sinal trocado. Refaça a subtração do denominador.` : extra || `Confira ${nome}.`) });
      const cs = dup ? [
        { id: 'A', ...tr('A', k.A, `Para A, cancele ${i(S.fator(q.s))} e troque ${i('z')} por ${i(q.s)}.`) },
        { id: 'B0', ...tr('B₀', k.B0, `Para B₀, cancele ${i(`${S.fator(q.b)}^2`)} inteiro e troque ${i('z')} por ${i(q.b)}.`) },
        { id: 'B1', ...tr('B₁', k.B1, `Para B₁, derive a fração que sobrou (regra do quociente) e só depois troque ${i('z')} por ${i(q.b)}.`) }
      ] : [
        { id: 'A1', ...tr('A₁', k.A1, `Para A₁, cancele ${i(S.fator(q.r[0]))} e troque ${i('z')} por ${i(q.r[0])}.`) },
        { id: 'A2', ...tr('A₂', k.A2, `Para A₂, cancele ${i(S.fator(q.r[1]))} e troque ${i('z')} por ${i(q.r[1])}.`) }
      ];
      const monta = `Os coeficientes estão certos. Monte ${i('f(k)')} pela tabela e troque ${i('k')} pelo número.${dup && q.b !== 1 ? ` Lembre que ${i(`\\frac{z}{${S.fator(q.b)}^2}`)} vira ${i(`\\frac{1}{${q.b}}k${S.pot(q.b)}`)}.` : ''}`;
      cs.push({ id: 'f0', r: k.f(0), dica: () => monta }, { id: 'f1', r: k.f(1), dica: () => monta });
      const rot = { A: 'A =', B0: 'B_0 =', B1: 'B_1 =', A1: 'A_1 =', A2: 'A_2 =', f0: 'f(0) =', f1: 'f(1) =' };
      return {
        q, k, enun: `<p>Ache os coeficientes, escreva ${i('f(k)')} no papel e calcule ${i('f(0)')} e ${i('f(1)')} com ela.</p>${d(`F(z) = ${S.Ftex(q)}`)}${d(`\\frac{F(z)}{z} = ${forma}`)}`,
        campos: `<div class="campos">${cs.map(c => campo(c.id, i(rot[c.id]))).join('')}</div>`,
        corrigir(el) { const r = corrigeCampos(el, cs); return r.ok ? { ok: true, msg: `${i(`f(k) = ${k.tex}`)}. Confira se a sua expressão é esta.` } : r; },
        res: () => S.resFracoes(q)
      };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
