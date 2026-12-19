/* Treinos da unidade 2: serie, rec, diagrama, ed1, hed2, yo. */
(function (g) {
  'use strict';
  const S = g.Resolve, { d, i, R, pt } = S, { TIPOS, campo, corrigeCampos } = g.Treinos;
  const perto = (x, y, t = 0.011) => Math.abs(x - y) <= t;
  const sel = (id, rot, ops) => `<label>${rot} <select data-c="${id}" aria-label="${id}"><option value="">escolha</option>${ops.map(o => `<option value="${o[0]}">${o[1]}</option>`).join('')}</select></label>`;
  const lido = (el, id) => el.querySelector(`select[data-c="${id}"]`).value;
  const campos = cs => `<div class="campos">${cs.join('')}</div>`;

  /* ---- sistemas em série (tipo da P2 Q1) ---- */
  TIPOS.serie = {
    niveis: ['números inteiros', 'decimais, como na prova', 'ordem trocada ou base negativa'],
    gerar(nv, Rn) {
      let a, b;
      if (nv === 0) { const [p, q] = Rn.de([[1, 2], [1, 4], [1, 5], [3, 4], [2, 5], [3, 5], [1, 3], [2, 3]]), m = Rn.int(1, 2); a = q * m; b = p * m; } else {
        const q = Rn.de([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]);
        do { b = Rn.int(8, 45) / 10; a = R(b / q, 4); } while (a !== R(a, 1) || a > 15);
        if (nv === 2 && Rn.int(0, 1)) { if (Rn.int(0, 1)) a = -a; else b = -b; }
      }
      const inv = nv === 2 ? !!Rn.int(0, 1) : false, q = { a, b, inv }, C = S.serieC(q), T = inv ? 2 : 1, M = inv ? 1 : 2;
      const linha = [`h_${T}(k) = ${pt(a)},\\; \\text{para todo } k`, `h_${M}(k) = ${pt(b)},\\; k \\ge 0 \\;\\text{ e zero para } k < 0`];
      if (inv) linha.reverse();
      return {
        q, C, enun: `<p>Dois sistemas LIT em série, ${i('u \\to h_1 \\to h_2 \\to y')}, com</p>${linha.map(d).join('')}<p>A resposta ao impulso do conjunto é ${i('h(k) = C \\cdot (\\text{base})^k')}. Use três casas decimais.</p>`,
        campos: campos([campo('C', i('C =')), campo('base', 'base ='), sel('dom', 'vale', [['t', 'para todo k'], ['p', 'só para k ≥ 0'], ['n', 'só para k < 0']])]),
        corrigir(el) {
          if (!lido(el, 'dom')) return { ok: false, falta: true, msg: 'Preencha C e a base e escolha para quais k a resposta vale.' };
          const r = corrigeCampos(el, [
            { id: 'C', r: C, tol: 0.011, dica: x => (perto(x, 1 - b / a) ? `${i('1 - q')} é o denominador. Falta fazer ${i('\\frac{1}{1-q}')}.` : perto(x, 1 / (1 - a / b)) ? `A razão está invertida. Dentro da soma ficou ${i('\\left(\\frac{b}{a}\\right)^n')}, com a base do sinal que vale para todo k embaixo.` : perto(x, 1 / (1 + b / a)) ? `Confira o sinal da razão ${i(`\\frac{${b}}{${a}}`)} na conta ${i('1 - q')}.` : `A soma é ${i('\\frac{1}{1-q}')}, com ${i('q = \\frac{b}{a}')} e ${i('a')} a base do sinal que vale para todo k.`) },
            { id: 'base', r: a, dica: x => (perto(x, b) ? 'Essa é a base do sinal que começa em k = 0. Fica a do sinal que vale para todo k, porque foi ela que saiu da soma.' : 'A base é a do sinal que vale para todo k.') }]);
          if (!r.ok) return r;
          return lido(el, 'dom') === 't' ? { ok: true, msg: d(`h(k) \\approx ${R(C)}\\,${pt(a)}\\; \\text{ para todo } k`) } : { ok: false, msg: 'C e a base estão certos. Agora os instantes: em algum passo da conta foi preciso supor k ≥ 0?' };
        },
        res: () => S.resSerie(q)
      };
    }
  };

  /* ---- recorrência (preparação, e a conferência de todas as outras) ---- */
  TIPOS.rec = {
    niveis: ['primeira ordem', 'segunda ordem', 'resposta ao impulso'],
    gerar(nv, Rn) {
      const q = {}, um = Rn.int(0, 1), o = nv === 0 ? 1 : nv === 1 ? 2 : Rn.int(1, 2), dl = nv === 2;
      if (o === 1) q.a = Rn.naoZero(-4, 5); else { q.a1 = Rn.naoZero(-5, 5); q.a0 = Rn.naoZero(-6, 6); }
      q.b = Rn.de([1, 2, 3, 4, 5, -2, -3]);
      if (dl) { q.u = 'delta'; q.adv = um; } else { q.u = um ? 'um' : Rn.de([2, 3, -1, -2]); q.ini = o === 1 ? [Rn.int(-3, 5)] : [Rn.int(-3, 4), Rn.int(-3, 4)]; }
      const u = dl ? S.delta2 : q.u === 'um' ? () => 1 : k => Math.pow(q.u, k), { y } = S.recorre(q, u, dl ? Array(o).fill(0) : q.ini, dl ? -o : 0, dl ? o + 3 : 3);
      const ks = dl ? [0, 1, 2, 3].slice(0, o + 2) : [o, o + 1, o + 2], nome = dl ? 'h' : 'y', eq = o === 1 ? S.eq1(q) : S.eq2(q);
      const troca = dl && q.adv ? `Aqui a entrada é ${i('\\delta(k+1)')}. Ela vale 1 quando ${i('k+1 = 0')}.` : '';
      const cs = ks.map(k => ({ id: 'v' + k, r: y[k], dica: () => `Confira ${i(`${nome}(${k})`)}: use ${i(`k = ${k - o}`)} na equação inteira. ${o === 2 ? 'Ao passar os termos para a direita, os dois sinais trocam. ' : ''}${troca}` }));
      return {
        q, y, ks,
        enun: dl ? `<p>Calcule os primeiros valores da resposta ao impulso, com ${i('u(k) = \\delta(k)')} e o sistema parado antes de ${i('k = 0')}:</p>${d(eq)}`
          : `<p>Calcule os próximos valores, com ${i(q.u === 'um' ? 'u(k) = 1' : `u(k) = ${pt(q.u)}`)}, ${i(`y(0) = ${q.ini[0]}`)}${o === 2 ? ` e ${i(`y(1) = ${q.ini[1]}`)}` : ''}:</p>${d(eq)}`,
        campos: campos(ks.map(k => campo('v' + k, i(`${nome}(${k}) =`)))), corrigir: el => corrigeCampos(el, cs), res: () => S.resRec(q)
      };
    }
  };

  /* ---- diagrama com um delay (tipo da P2 Q3) ---- */
  TIPOS.diagrama = {
    niveis: ['um ganho na saída', 'dois ganhos, como na prova', 'da equação para o desenho'],
    gerar(nv, Rn) {
      const c = () => Rn.de([2, 3, 4, 5, 6, 7, 8, 0.5, -2, -3, -4, -5]), a = Rn.de([2, 3, 4, 5, 0.5, 0.2, -2, -3, -0.5]);
      let b0, b1; do { b0 = c(); b1 = c(); } while (b0 === b1 || b0 === a || b1 === a);
      if (nv === 0) { if (Rn.int(0, 1)) b0 = 0; else b1 = 0; }
      const q = { a, b0, b1 }, esp = nv > 0 && Rn.int(0, 2) === 0;
      const des = t => `<div data-diagrama='${JSON.stringify({ tipo: 'delay', esp, ...t })}'></div>`;
      if (nv === 2) {
        const ls = Rn.embaralha(['P', 'Q', 'R']), val = [a, b0, b1], qual = ['o ganho da volta', 'o ganho depois do D', 'o ganho antes do D'];
        const diz = [`Ele multiplica ${i('y(k)')}.`, `O que sai depois do D traz ${i('u(k)')}.`, `O que sai antes do D traz ${i('u(k+1)')}, porque ainda não passou pelo atraso.`];
        const cs = ls.map((L, j) => ({ id: L, r: val[j], dica: x => (j && x === val[3 - j] ? `${L} está trocado com o outro ganho de saída. ` : '') + `No desenho, ${L} é ${qual[j]}. ${diz[j]}` })).sort((x, y) => (x.id < y.id ? -1 : 1));
        return { q, enun: `<p>Quais ganhos fazem o desenho representar esta equação?</p>${d(S.eqDiag(q))}${des({ a: ls[0], b0: ls[1], b1: ls[2] })}`, campos: campos(cs.map(x => campo(x.id, i(`${x.id} =`)))), ligar: el => g.Figuras && g.Figuras.pinta(el), corrigir: el => corrigeCampos(el, cs), res: () => S.resDiag(q) };
      }
      const cs = [
        { id: 'y', r: a, dica: () => `Quem multiplica ${i('y(k)')} é o ganho da volta, o que liga a saída do D ao somador da entrada.` },
        { id: 'u0', r: b0, dica: x => (x === b1 ? 'Está trocado. ' : '') + `Quem traz ${i('u(k)')} é o ganho ligado <strong>depois</strong> do D.${b0 === 0 ? ' Há algum neste desenho?' : ''}` },
        { id: 'u1', r: b1, dica: x => (x === b0 ? 'Está trocado. ' : '') + `Quem traz ${i('u(k+1)')} é o ganho ligado <strong>antes</strong> do D.${b1 === 0 ? ' Há algum neste desenho?' : ''}` }];
      return {
        q, enun: `<p>Ache a equação entrada-saída do sistema. Se um termo não existir, o coeficiente dele é 0.</p>${des({ a, b0: b0 === 0 ? undefined : b0, b1: b1 === 0 ? undefined : b1 })}`,
        campos: campos([`<span>${i('y(k+1) =')}</span>`, campo('y', ''), `<span>${i('y(k) \\;+')}</span>`, campo('u0', ''), `<span>${i('u(k) \\;+')}</span>`, campo('u1', ''), `<span>${i('u(k+1)')}</span>`]),
        ligar: el => { if (g.Figuras) g.Figuras.pinta(el); ['coeficiente de y(k)', 'coeficiente de u(k)', 'coeficiente de u(k+1)'].forEach((t, j) => el.querySelectorAll('input')[j].setAttribute('aria-label', t)); },
        corrigir: el => { const r = corrigeCampos(el, cs); return r.ok ? { ok: true, msg: d(S.eqDiag(q)) } : r; }, res: () => S.resDiag(q)
      };
    }
  };

  /* ---- ED1 completa (tipo da P2 Q4) ---- */
  TIPOS.ed1 = {
    niveis: ['bases diferentes', 'mesma base, como na prova', 'misturado: você escolhe a forma'],
    gerar(nv, Rn) {
      const mesma = nv === 1 || nv === 2 && !!Rn.int(0, 1); let a, r, N;
      a = nv === 2 ? Rn.de([2, 3, 4, 5, -2, -3]) : Rn.int(2, nv ? 9 : 6);
      if (mesma) { r = a; N = Rn.int(2, 9); } else { do { r = nv === 2 ? Rn.de([1, 2, 3, 4, 5, -1, -2]) : Rn.int(1, 6); } while (r === a); N = Rn.naoZero(-4, 4); }
      const b = mesma ? N : N * (r - a), y0 = nv === 2 ? Rn.int(-4, 6) : Rn.int(1, 9), q = { a, b, y0, r }, x = S.ed1(q);
      if (!x.M || Math.abs(b) > 20) return this.gerar(nv, Rn);
      const A = pt(a), B = r === 1 ? '1^k' : pt(r), fD = `M\\,${A} + N\\,${B}`, fI = `M\\,${A} + N\\,k\\,${pt(a, 'k-1')}`;
      const cM = { id: 'M', r: x.M, dica: v => (mesma ? `O termo com ${i(`M\\,${A}`)} é só a resposta homogênea, ${i('a^k y(0)')}.` : v === y0 ? `${i(y0)} é só a parte de ${i('y_o')}. A ${i('y_p')} também tem um termo com ${i(A)}: some os dois.` : `Some os dois termos com ${i(A)}, o de ${i('y_o')} e o de ${i('y_p')}. Em ${i('k = 0')}, ${i('M + N')} tem de dar ${i(`y(0) = ${y0}`)}.`) };
      const cN = { id: 'N', r: x.N, dica: v => (mesma ? (perto(v, b / a, 0.006) ? `Você já embutiu a divisão por ${i('a')}. Com o expoente ${i('k-1')}, o número da frente é só o ${i('b')}.` : `${i('Y_p(z)')} é ${i('b')} vezes ${i(`\\frac{z}{${S.fator(a)}^2}`)}, e essa fração vira ${i(`k\\,${pt(a, 'k-1')}`)}.`) : v === -x.N ? `O sinal está trocado. Cubra ${i(S.fator(r))} e troque ${i('z')} por ${i(r)} no que sobrou.` : `${i('N')} é o coeficiente da raiz ${i(`z = ${r}`)}, a da entrada: ${i(`\\frac{${b}}{${S.menos(a)}}`)} em ${i(`z = ${r}`)}.`) };
      const enun = `<p>Obtenha ${i('y(k)')} para ${i(`u(k) = ${r === 1 ? '1' : pt(r)}`)}, ${i('k \\ge 0')}, com ${i(`y(0) = ${y0}`)}:</p>${d(S.eq1(q))}`;
      const certa = mesma ? 'I' : 'D', cs = [cM, cN];
      return {
        q, x, enun: enun + (nv < 2 ? `<p>A resposta tem a forma ${i(`y(k) = ${mesma ? fI : fD}`)}. Quanto valem ${i('M')} e ${i('N')}?</p>` : `<p>Primeiro decida a forma: (I) ${i(fI)} ou (II) ${i(r === a ? `M\\,${A} + N\\,${A}` : fD)}.</p>`),
        campos: campos([nv < 2 ? '' : sel('forma', 'forma', [['I', 'I, com k'], ['D', 'II, sem k']]), campo('M', i('M =')), campo('N', i('N ='))]),
        corrigir(el) {
          if (nv === 2) {
            const f = lido(el, 'forma');
            if (!f) return { ok: false, falta: true, msg: 'Escolha a forma e preencha M e N.' };
            if (f !== certa) return { ok: false, msg: `Compare a base da entrada, ${i(r)}, com o ${i('a')} do sistema, ${i(a)}. ${mesma ? 'São iguais, então a raiz se repete.' : 'São diferentes, então cada raiz gera a sua exponencial.'}` };
          }
          const z = corrigeCampos(el, cs);
          return z.ok ? { ok: true, msg: `${i(`y(k) = ${x.tex}`)}. Confira ${i(`y(1) = ${R(x.f(1))}`)} pela equação.` } : z;
        },
        res: () => S.resED1(q)
      };
    }
  };

  /* ---- ED2: resposta ao impulso (tipo da P2 Q2) ---- */
  TIPOS.hed2 = {
    niveis: ['entrada b u(k)', 'entrada b u(k+1), como na prova', 'decimais'],
    gerar(nv, Rn) {
      const s = () => (nv === 2 ? Rn.naoZero(-99, 60) / 10 : Rn.naoZero(-7, 7)); let r1, r2;
      do { r1 = s(); r2 = s(); } while (r1 <= r2 || r1 + r2 === 0 || r1 - r2 > 12);
      const adv = nv === 0 ? 0 : nv === 1 ? 1 : Rn.int(0, 1), C0 = nv === 2 ? Rn.de([1, 1, 2, 3, 0.5, 1.5]) : Rn.de([1, 1, 2, 3, 4]);
      const q = { r1, r2, b: R(C0 * (r1 - r2), 4), adv }, x = S.hed2(q), e = S.ed2(q);
      const tr = (id, r, o) => ({ id, r, tol: 1e-6, dica: v => (perto(v, o, 1e-6) ? `Chame de ${i('r_1')} a maior das duas raízes.` : perto(v, -r, 1e-6) ? `O sinal está trocado. Em Bhaskara entra ${i('-a_1')}, e ${i(`a_1 = ${e.a1}`)}.` : `Resolva ${i(`x^2 + ${S.par(e.a1)}x + ${S.par(e.a0)} = 0`)}. A soma das raízes é ${i(R(-e.a1))} e o produto, ${i(e.a0)}.`) });
      const cs = [tr('r1', r1, r2), tr('r2', r2, r1), { id: 'C', r: x.C, tol: 0.011, dica: v => (perto(v, q.b) ? `Falta dividir por ${i('r_1 - r_2')}.` : perto(v, q.b / (r1 + r2)) ? `É ${i('r_1 - r_2')}, não a soma. Cuidado com o sinal ao subtrair ${i(r2)}.` : `${i('C = \\frac{b}{r_1 - r_2}')}, com ${i(`b = ${q.b}`)}.`) }];
      return {
        q, x, enun: `<p>Ache a resposta ao impulso, no formato ${i('h(k) = C\\,r_1^{\\,m} - C\\,r_2^{\\,m}')}, com ${i('r_1 > r_2')}:</p>${d(S.eq2(e))}`,
        campos: campos([campo('r1', i('r_1 =')), campo('r2', i('r_2 =')), campo('C', i('C =')), sel('m', 'expoente m', [['k', 'k'], ['k-1', 'k − 1'], ['k+1', 'k + 1']])]),
        corrigir(el) {
          const m = lido(el, 'm');
          if (!m) return { ok: false, falta: true, msg: 'Preencha os campos e escolha o expoente.' };
          const z = corrigeCampos(el, cs);
          if (!z.ok) return z;
          return m === x.E ? { ok: true, msg: i(`h(k) = ${x.tex}`) } : { ok: false, msg: `Raízes e coeficiente certos. O modelo padrão, com ${i('u(k)')}, tem expoente ${i('k-1')}. ${adv ? `Aqui a entrada é ${i('u(k+1)')}, então troque ${i('k')} por ${i('k+1')}.` : `Aqui a entrada também é ${i('u(k)')}, sem adiantar.`}` };
        },
        res: () => S.resHED2(q)
      };
    }
  };

  /* ---- ED2: resposta homogênea (tipo da P2 Q5) ---- */
  TIPOS.yo = {
    niveis: ['y(0) = 0, como na prova', 'y(0) diferente de zero', 'raízes distintas'],
    gerar(nv, Rn) {
      const b = Rn.int(2, 15), M1 = () => Rn.naoZero(-5, 5); let q, cs, forma;
      if (nv < 2) {
        const r = Rn.naoZero(-7, 7) || 2, rr = Math.abs(r) === 1 ? 2 * r : r;
        if (nv === 0) q = { r1: rr, r2: rr, y0: 0, y1: Rn.naoZero(-15, 15), b }; else { const M = M1(), N = M1(); q = { r1: rr, r2: rr, y0: M, y1: (M + N) * rr, b }; if (!q.y1) return this.gerar(nv, Rn); }
        const x = S.yo(q), cr = { id: 'r', r: rr, dica: v => (v === -rr ? `O sinal está trocado: ${i('r = -\\frac{a_1}{2}')}.` : `Com ${i('\\Delta = 0')}, ${i('r = -\\frac{a_1}{2}')}.`) };
        if (nv === 0) { forma = 'C\\,k\\,r^{k-1}'; cs = [cr, { id: 'C', r: q.y1, dica: v => (v === b ? `${i(b)} é o número da entrada, e ela não entra em ${i('y_o')}.` : perto(v, q.y1 / rr) ? `Esse seria o número com expoente ${i('k')}. Aqui o expoente é ${i('k-1')}.` : `Ponha ${i('k = 1')} na forma: ${i('C \\cdot 1 \\cdot r^0 = y(1)')}.`) }]; } else {
          forma = '(M + N k)\\,r^k'; cs = [cr, { id: 'M', r: x.M, dica: () => `Em ${i('k = 0')}, ${i('(M + 0)\\,r^0 = y(0)')}.` }, { id: 'N', r: x.N, dica: v => (v === x.M + x.N ? `Esse é ${i('M + N')}. Falta subtrair ${i('M')}.` : `Em ${i('k = 1')}, ${i('(M + N)\\,r = y(1)')}. Cuidado com o sinal de ${i('r')}.`) }];
        }
      } else {
        let r1, r2, C1, C2; do { r1 = Rn.naoZero(-5, 6); r2 = Rn.naoZero(-6, 5); C1 = M1(); C2 = M1(); } while (r1 <= r2 || r1 + r2 === 0 || r1 === 1 || r2 === 1);
        q = { r1, r2, y0: C1 + C2, y1: C1 * r1 + C2 * r2, b }; forma = 'C_1\\,r_1^k + C_2\\,r_2^k';
        const e = S.ed2(q), tr = (id, r, o) => ({ id, r, dica: v => (v === o ? `Chame de ${i('r_1')} a maior raiz.` : `A soma das raízes é ${i(`-a_1 = ${R(-e.a1)}`)} e o produto, ${i(`a_0 = ${e.a0}`)}.`) });
        cs = [tr('r1', r1, r2), tr('r2', r2, r1), { id: 'C1', r: C1, dica: () => i('C_1 = \\frac{y(1) - r_2\\,y(0)}{r_1 - r_2}') }, { id: 'C2', r: C2, dica: () => `Em ${i('k = 0')}, ${i(`C_1 + C_2 = y(0) = ${q.y0}`)}.` }];
      }
      const rot = { r: 'r =', C: 'C =', M: 'M =', N: 'N =', r1: 'r_1 =', r2: 'r_2 =', C1: 'C_1 =', C2: 'C_2 =' };
      return {
        q, enun: `<p>Ache a resposta homogênea ${i('y_o(k)')} com ${i(`y(0) = ${q.y0}`)} e ${i(`y(1) = ${q.y1}`)}:</p>${d(S.eq2(S.ed2(q)))}<p>Ela tem a forma ${i(forma)}${nv === 2 ? `, com ${i('r_1 > r_2')}` : ''}.</p>`,
        campos: campos(cs.map(c => campo(c.id, i(rot[c.id])))),
        corrigir(el) { const z = corrigeCampos(el, cs); return z.ok ? { ok: true, msg: i(`y_o(k) = ${S.yo(q).tex}`) } : z; },
        res: () => S.resYo(q)
      };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
