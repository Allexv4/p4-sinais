/* Resolvedores da unidade 2: sistemas em série, recorrência, diagrama de blocos, ED1 e ED2.
   Mesmo formato da unidade 1: fórmula geral -> letras -> contas -> comentário. */
(function (g) {
  'use strict';
  const { passo, final } = g.Curso, { d, i, par, soma, menos, fator } = g.Resolve;

  /* ---------- escrita ---------- */
  const R = (x, c = 3) => Number(x.toFixed(c)) || 0; // arredonda e tira o -0
  const ig = (x, c = 3) => `${Math.abs(x - R(x, c)) < 1e-9 ? '=' : '\\approx'} ${R(x, c)}`;
  const op = x => `${x < 0 ? '+' : '-'} ${Math.abs(x)}`;
  const pt = (r, e = 'k') => `(${r})^${e.length > 1 ? `{${e}}` : e}`;
  const ex = (c, r, e) => [R(c), r === 1 ? '' : pt(r, e)]; // c·r^k, com 1^k = 1
  // como soma(), mas aceita letra no lugar do coeficiente
  function lin(ts) {
    let s = '';
    ts.filter(t => t[0] !== 0).forEach(([c, x]) => {
      const n = typeof c === 'number' && c < 0, m = typeof c === 'string' ? `${c}\\,` : Math.abs(c) === 1 ? '' : Math.abs(c);
      s += (s ? (n ? ' - ' : ' + ') : n ? '-' : '') + m + x;
    });
    return s || '0';
  }
  const eq1 = q => `y(k+1) = ${lin([[q.a, 'y(k)'], [q.b, q.adv ? 'u(k+1)' : 'u(k)']])}`;
  const eq2 = q => `${lin([[1, 'y(k+2)'], [q.a1, 'y(k+1)'], [q.a0, 'y(k)']])} = ${lin([[q.b, q.adv ? 'u(k+1)' : 'u(k)']])}`;
  const ed2 = q => ({ ...q, a1: R(-(q.r1 + q.r2), 6), a0: R(q.r1 * q.r2, 6) });
  const tab = (cab, ls) => `<div class="rola"><table class="num"><tr>${cab.map(x => `<th>${x}</th>`).join('')}</tr>${ls.map(l => `<tr>${l.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;

  /* ---------- recorrência ----------
     q = {a, b} (ED1) ou {a1, a0, b} (ED2), com adv = 1 se a entrada é u(k+1); ini = [y(0), y(1)]; u(k) é função.
     Devolve as linhas, com a conta escrita, e os valores de y. */
  function recorre(q, u, ini, de, n) {
    const o = q.a1 === undefined ? 1 : 2, y = {}, ls = [];
    ini.forEach((v, j) => { y[de + j] = v; });
    for (let k = de; k < de + n; k++) {
      const uk = u(k + (q.adv || 0)), t = (o === 1 ? [[q.a, y[k]]] : [[R(-q.a1, 6), y[k + 1]], [R(-q.a0, 6), y[k]]]).concat(q.b ? [[q.b, uk]] : []);
      const v = R(t.reduce((s, [c, x]) => s + c * x, 0), 6);
      y[k + o] = v;
      ls.push({ k, o, v, conta: t.map(([c, x]) => `${par(c)} \\cdot ${par(R(x, 4))}`).join(' + ') });
    }
    return { ls, y };
  }
  // tabela de conferência: recorrência de um lado, fórmula do outro
  const confere = (ls, f, nome = 'y') => tab(['k', 'pela equação', 'pela resposta'],
    ls.map(l => [i(l.k), i(`${nome}(${l.k + l.o}) = ${l.conta} ${ig(l.v)}`), i(`${nome}(${l.k + l.o}) ${ig(f(l.k + l.o))}`)]));
  const delta = k => (k === 0 ? 1 : 0);

  // exercício de recorrência: q.u = 'delta' | 'um' | número (base da exponencial)
  function resRec(q) {
    const o = q.a1 === undefined ? 1 : 2, dl = q.u === 'delta', de = dl ? -o : 0;
    const u = dl ? delta : q.u === 'um' ? () => 1 : k => Math.pow(q.u, k), ini = dl ? Array(o).fill(0) : q.ini, n = dl ? o + 2 : 3;
    const { ls } = recorre(q, u, ini, de, n), nome = dl ? 'h' : 'y', ent = q.adv ? 'u(k+1)' : 'u(k)';
    const isol = o === 1 ? eq1(q) : `y(k+2) = ${lin([[R(-q.a1, 6), 'y(k+1)'], [R(-q.a0, 6), 'y(k)'], [q.b, ent]])}`;
    return passo(1, 'Deixar sozinho o valor mais adiantado', {
      f: d((o === 1 ? 'y(k+1) = a\\,y(k)' : 'y(k+2) = -a_1\\,y(k+1) - a_0\\,y(k)') + ` + b\\,${ent}`), fonte: o === 1 ? `12-eds1, p. ${q.adv ? 8 : 7}` : '12-eds2, p. 1 e 23, com os dois termos passados para a direita',
      l: `<p>A equação é ${i(o === 1 ? eq1(q) : eq2(q))}.</p>`, c: d(isol),
      p: o === 1 ? 'Ela já vem pronta: diz como calcular o próximo valor a partir do atual.' : 'Ao passar para o outro lado, os dois sinais trocam. Assim a equação vira uma receita: o próximo valor sai dos dois anteriores.'
    }) + passo(2, 'Separar o que você já sabe', {
      f: dl ? d('u(k) = \\delta(k) \\qquad h(k) = 0,\\; k < 0') : '', fonte: dl ? '08-Sistemas-digital, p. 13 e 22' : '',
      l: dl ? `<p>A resposta ao impulso é a saída quando a entrada é ${i('\\delta')} e o sistema estava parado. Então ${i('u(0) = 1')} e todos os outros valores de ${i('u')} são 0.</p>`
        : `<p>${i(`y(0) = ${q.ini[0]}`)}${o === 2 ? `, ${i(`y(1) = ${q.ini[1]}`)}` : ''} e ${i(q.u === 'um' ? 'u(k) = 1' : `u(k) = ${pt(q.u)}`)}, ou seja, ${i(`u(0) = ${u(0)},\\; u(1) = ${u(1)},\\; u(2) = ${u(2)}`)}.</p>`,
      p: dl ? `Comece em ${i(`k = ${de}`)}, que é o primeiro ${i('k')} em que a equação dá ${i('h(0)')}.` : ''
    }) + passo(3, 'Calcular um valor por vez', {
      f: d(isol.replace(/y\(/g, dl ? 'h(' : 'y(').replace('u(k', dl ? '\\delta(k' : 'u(k')), fonte: 'passo 1',
      c: tab(['k', 'conta'], ls.map(l => [i(l.k), i(`${nome}(${l.k + o}) = ${l.conta} = ${l.v}`)])),
      p: `Troque ${i('k')} na equação inteira, inclusive dentro de ${i(q.adv ? 'u(k+1)' : 'u(k)')}, e use o valor que acabou de sair na linha de baixo.`
    });
  }

  /* ---------- 1. sistemas em série: a^k para todo k, com b^k para k >= 0 ---------- */
  // q = {a, b, inv}: a = base do sinal que vale para todo k; inv = true quando ele está no segundo bloco
  const serieC = q => 1 / (1 - q.b / q.a);
  function resSerie(q) {
    const { a, b } = q, T = q.inv ? 'h_2' : 'h_1', M = q.inv ? 'h_1' : 'h_2', r = R(b / a, 4), C = serieC(q), C3 = R(C);
    const ps = [0, 1, 2, 3, 4].map(n => Math.pow(b / a, n));
    return passo(1, 'Trocar os dois blocos por um só', {
      f: d('h = h_1 * h_2'), fonte: '08-Sistemas-digital, p. 16, sistemas em série',
      l: `<p>${i(`${T}(k) = ${pt(a)}`)} para <strong>todo k</strong>, inclusive os negativos. ${i(`${M}(k) = ${pt(b)}`)} só para ${i('k \\ge 0')}, e 0 antes.</p>`,
      p: `A saída do primeiro bloco é a entrada do segundo. Como cada bloco faz uma convolução, os dois juntos equivalem a um bloco só, com ${i('h = h_1 * h_2')}. Não é produto nem soma: a soma é do caso em paralelo.`
    }) + passo(2, 'Escolher a soma e os limites', {
      f: d('(h_1 * h_2)(k) = \\sum_{n=-\\infty}^{+\\infty} h_1(n)\\,h_2(k-n) = \\sum_{n=-\\infty}^{+\\infty} h_2(n)\\,h_1(k-n)'), fonte: '04-conv_d, p. 4 e 5 (a convolução é comutativa)',
      l: `<p>Deixe com ${i('n')} o sinal que é nulo para ${i('k < 0')}, o ${i(M)}: ${i(`${M}(n) = ${pt(b, 'n')}`)} e ${i(`${T}(k-n) = ${pt(a, 'k-n')}`)}.</p>`,
      c: d(`h(k) = \\sum_{n=0}^{\\infty} ${pt(b, 'n')} \\cdot ${pt(a, 'k-n')}`),
      p: `A soma começa em 0, porque ${i(`${M}(n) = 0`)} para ${i('n < 0')}. E não para em ${i('n = k')}: ${i(T)} vale para todo ${i('k')}, então nunca fica zero. A soma curta, de 0 até ${i('k')}, exige que os dois sinais sejam nulos antes da origem <span class="fonte">04-conv_d, p. 6</span>.`
    }) + passo(3, 'Tirar da soma o que não depende de n', {
      f: d('a^{k-n} = a^k \\cdot a^{-n} \\qquad b^n \\cdot a^{-n} = \\left(\\frac{b}{a}\\right)^n'), fonte: 'regras de potência, como em 04-conv_d, p. 16',
      l: `<p>${i(`a = ${a}`)}, ${i(`b = ${b}`)}, e a razão é ${i(`\\frac{b}{a} = \\frac{${b}}{${a}} = ${r}`)}.</p>`,
      c: d(`h(k) = ${pt(a)} \\sum_{n=0}^{\\infty} ${pt(r, 'n')}`),
      p: `O contador é ${i('n')}, então ${i(pt(a))} é o mesmo em todos os termos e sai da soma. O que sobra dentro não tem ${i('k')}: é um número só.`
    }) + passo(4, 'Somar a série geométrica', {
      f: d('\\sum_{n=0}^{\\infty} q^n = \\frac{1}{1-q}, \\quad |q| < 1'), fonte: '06-TZ, p. 2, com q no lugar de az⁻¹',
      l: `<p>${i(`q = ${r}`)}, e ${i(`|q| = ${Math.abs(r)} < 1`)}, então a série tem soma.</p>`,
      c: d(`\\frac{1}{1 ${op(r)}} = \\frac{1}{${R(1 - b / a, 4)}} ${ig(C)}`),
      p: 'Cada termo é menor que o anterior, por isso a soma infinita para em um valor. Se a razão fosse maior que 1, ela cresceria sem parar.'
    }) + passo(5, 'Escrever h(k) e dizer para quais k vale', {
      f: d('h(k) = \\frac{1}{1 - b/a}\\,a^k \\quad \\text{para todo } k'), fonte: 'passos 3 e 4 com letras; 04-conv_d, p. 16',
      c: d(`h(k) ${C3 === C ? '=' : '\\approx'} ${C3}\\,${pt(a)} \\quad \\text{para todo } k`),
      p: `Nenhum passo pediu ${i('k \\ge 0')}, então o resultado vale também para ${i('k')} negativo. Fica a base do sinal que existe para todo ${i('k')}; a outra só muda o número da frente.`
    }) + passo(6, 'Conferir com k = 0', {
      f: d(`h(0) = \\sum_{n=0}^{\\infty} ${M}(n)\\,${T}(-n)`), fonte: 'passo 2 com k = 0',
      c: `<p>Os cinco primeiros termos: ${i(`${soma(ps.map(x => [R(x), '']))} \\approx ${R(ps.reduce((s, x) => s + x, 0))}`)}. Já está perto de ${i(C3)}, e os próximos termos são cada vez menores. Bate.</p>` +
        `<p>E em ${i('k = -1')}: ${i(`h(-1) \\approx ${C3}\\,${pt(a, '-1')} \\approx ${R(C / a)}`)}. Não é zero, então uma alternativa que diz "zero para ${i('k < 0')}" está errada.</p>`
    }) + final(d(`h(k) ${C3 === C ? '=' : '\\approx'} ${C3}\\,${pt(a)} \\quad \\text{para todo } k`));
  }

  /* ---------- 2. diagrama com um delay -> equação ---------- */
  // q = {a, b0, b1}, números ou letras. b0 sai depois do D, b1 sai antes do D
  const eqDiag = q => `y(k+1) = ${lin([[q.a, 'y(k)'], [q.b0, 'u(k)'], [q.b1, 'u(k+1)']])}`;
  function resDiag(q) {
    const { a, b0, b1 } = q, num = typeof a === 'number', dois = b0 !== 0 && b1 !== 0;
    const sai = (x, y) => lin([[b0, x], [b1, y]]), col = (x, y) => lin([[b0, `\\left[${x}\\right]`], [b1, `\\left[${y}\\right]`]]);
    const X1 = lin([[a, 'x(k)'], [1, 'u(k)']]), X2 = lin([[a, 'x(k+1)'], [1, 'u(k+1)']]), v = (c, x) => (num ? `${par(c)} \\cdot ${x}` : x === 0 ? '0' : x === 1 ? c : `${c}\\,${x}`);
    const p = i, y1 = num ? R(b0 + a * b1, 6) : `${b0} + ${a}\\,${b1}`;
    return passo(1, 'Dar nome aos fios em volta do D', {
      f: d('\\text{delay:}\\quad \\text{saída}(k) = \\text{entrada}(k-1)'), fonte: '08-Sistemas-digital, p. 2',
      l: `<p>Chame a <strong>saída</strong> do D de ${i('x(k)')}. Então o fio que <strong>entra</strong> no D é ${i('x(k+1)')}: um instante depois, é ele que vai estar saindo.</p>`,
      p: `O nome ${i('x(k)')} é sempre o de quem sai do D. Todo o resto do desenho se lê a partir daí. É o estado ${i('x')} de 12-eds1, p. 4.`
    }) + passo(2, 'Ler o somador da entrada', {
      f: d('\\text{saída do somador} = \\text{soma do que chega nele}'), fonte: '08-Sistemas-digital, p. 2',
      l: `<p>Chegam dois fios: ${i('u(k)')}, e a volta, que é ${i('x(k)')} depois de passar pelo ganho ${p(a)}. O que sai do somador vai para a entrada do D, que é ${i('x(k+1)')}.</p>`,
      c: d(`x(k+1) = ${X1}`), p: `Esta é a equação do modelo padrão da ED1 <span class="fonte">12-eds1, p. 1</span>, com ${i('x')} no lugar de ${i('y')}.`
    }) + passo(3, dois ? 'Ler o somador da saída' : 'Ler a saída', {
      f: d('\\text{ganho:}\\quad \\text{saída} = K \\cdot \\text{entrada}'), fonte: '08-Sistemas-digital, p. 2',
      l: (b0 !== 0 ? `<p>O ganho ${p(b0)} pega o fio <strong>depois</strong> do D: leva ${i(lin([[b0, 'x(k)']]))}.</p>` : '') + (b1 !== 0 ? `<p>O ganho ${p(b1)} pega o fio <strong>antes</strong> do D: leva ${i(lin([[b1, 'x(k+1)']]))}.</p>` : ''),
      c: d(`y(k) = ${sai('x(k)', 'x(k+1)')}`), p: 'Siga cada fio com o dedo até o ganho e olhe de que lado do D ele saiu. É a posição que importa, e não o nome do ganho.'
    }) + passo(4, 'Avançar y um instante', {
      f: d(`x(k+1) = ${X1} \\qquad x(k+2) = ${X2}`), fonte: 'passo 2, e o passo 2 com k + 1 no lugar de k',
      l: `<p>Trocando ${i('k')} por ${i('k+1')} no passo 3: ${i(`y(k+1) = ${sai('x(k+1)', 'x(k+2)')}`)}.</p>`,
      c: d(`y(k+1) = ${col(X1, X2).replace(/^(-?)\\left\[(.*)\\right\]$/, (m, s, t) => (s ? m : t))}`),
      p: `A resposta pedida tem ${i('y')} e ${i('u')}, sem ${i('x')}. Para eliminar ${i('x')}, escrevemos ${i('y')} um passo à frente e usamos a equação do somador da entrada.`
    }) + passo(5, 'Juntar os termos e reconhecer y(k)', {
      f: d(`${sai('x(k)', 'x(k+1)')} = y(k)`), fonte: 'passo 3, lido da direita para a esquerda',
      l: `<p>Separe o que tem ${i('x')} do que tem ${i('u')}. Em todos os termos com ${i('x')} aparece o mesmo fator ${p(a)}.</p>`,
      c: d(`y(k+1) = ${num ? par(a) : a}\\,\\underbrace{\\left[${sai('x(k)', 'x(k+1)')}\\right]}_{y(k)} ${lin([[b0, 'u(k)'], [b1, 'u(k+1)']]).replace(/^(-?)/, (m, s) => (s ? '- ' : '+ '))}`) + d(eqDiag(q)),
      p: `O que sai depois do D traz ${i('u(k)')}. O que sai antes do D traz ${i('u(k+1)')}, porque ainda não passou pelo atraso. O ganho da volta é o que multiplica ${i('y(k)')}.`
    }) + passo(6, 'Conferir com um impulso', {
      f: d('u(k) = \\delta(k), \\quad \\text{sistema parado antes de } k = 0'), fonte: '08-Sistemas-digital, p. 13',
      c: `<p><strong>Pelo desenho.</strong> Em ${i('k = 0')} o D solta ${i('x(0) = 0')} e recebe ${i(`x(1) = ${v(a, 0)} + 1 = 1`)}, então ${i(`y(0) = ${[b0 !== 0 && v(b0, 0), b1 !== 0 && v(b1, 1)].filter(Boolean).join(' + ')}${num || b0 !== 0 && b1 !== 0 ? ` = ${b1}` : ''}`)}. ` +
        `Em ${i('k = 1')}: ${i('x(1) = 1')}, ${i(`x(2) = ${v(a, 1)} + 0 = ${a}`)}, então ${i(`y(1) = ${num ? [b0 !== 0 && v(b0, 1), b1 !== 0 && v(b1, par(a))].filter(Boolean).join(' + ') + ' = ' + y1 : y1}`)}.</p>` +
        `<p><strong>Pela equação.</strong> Com ${i('k = -1')}: ${i(`y(0) = ${[v(a, 0), b0 !== 0 && v(b0, 0), b1 !== 0 && v(b1, 1)].filter(Boolean).join(' + ')} = ${b1}`)}. ` +
        `Com ${i('k = 0')}: ${i(`y(1) = ${num ? [v(a, par(b1)), b0 !== 0 && v(b0, 1), b1 !== 0 && v(b1, 0)].filter(Boolean).join(' + ') + ' = ' + y1 : `${a}\\,${b1} + ${b0} + 0`}`)}. Bate.</p>`,
      p: `Os dois caminhos são independentes. Se algum termo de ${i('u')} estivesse com o instante errado, o valor apareceria no ${i('k')} errado.`
    }) + final(d(eqDiag(q)));
  }

  /* ---------- 3. ED1 completa: y(k+1) = a y(k) + b u(k), com u(k) = A r^k ---------- */
  function ed1(q) {
    const A = q.A || 1, C = R(q.b * A, 6), igual = q.r === q.a, N = igual ? C : C / (q.r - q.a), M = igual ? q.y0 : q.y0 - N;
    const f = k => (igual ? M * Math.pow(q.a, k) + (k === 0 ? 0 : N * k * Math.pow(q.a, k - 1)) : M * Math.pow(q.a, k) + N * Math.pow(q.r, k));
    const tex = igual ? soma([ex(M, q.a), [R(N), `k\\,${pt(q.a, 'k-1')}`]].map(([c, t]) => [c, t])) : soma([ex(N, q.r), ex(M, q.a)]);
    return { A, C, igual, M, N, f, tex, u: k => A * Math.pow(q.r, k) };
  }
  function resED1(q) {
    const { a, b, y0, r } = q, x = ed1(q), { A, C } = x, L = r === 1 ? 2 : 6, ut = A === 1 ? (r === 1 ? '1' : pt(r)) : soma([ex(A, r)]);
    const num = c => (c === 1 ? 'z' : `${c === -1 ? '-' : c}z`), { ls } = recorre(q, x.u, [y0], 0, 3), den = x.igual ? `${fator(a)}^2` : `${fator(r)}${fator(a)}`;
    const ypT = x.igual ? soma([[C, `k\\,${pt(a, 'k-1')}`]]) : soma([ex(x.N, r), ex(-x.N, a)]);
    const ca = Math.abs(C / a - R(C / a)) < 1e-9;
    return passo(1, 'Comparar com o modelo e separar as letras', {
      f: d('y(k+1) = a\\,y(k) + b\\,u(k) \\qquad y(k) = y_o(k) + y_p(k)'), fonte: '12-eds1, p. 5 e 7',
      l: `<p>${i(`a = ${a}`)}, ${i(`b = ${b}`)}, ${i(`y(0) = ${y0}`)} e ${i(`u(k) = ${ut}`)}.</p>`,
      p: `A saída é a soma de duas partes. ${i('y_o')} é o que o sistema faz sozinho por causa de ${i('y(0)')}. ${i('y_p')} é o que a entrada provoca com o sistema começando do zero. Como o sistema é linear, calculamos uma de cada vez.`
    }) + passo(2, 'Resposta homogênea', {
      f: d('y_o(k) = a^k\\,y(0)'), fonte: '12-eds1, p. 5',
      l: `<p>${i(`a = ${a}`)} e ${i(`y(0) = ${y0}`)}.</p>`, c: d(`y_o(k) = ${y0 === 0 ? '0' : soma([ex(y0, a)])}`),
      p: y0 === 0 ? `Como ${i('y(0) = 0')}, não há nada para o sistema fazer sozinho.` : `Sem entrada, a equação vira ${i(`y(k+1) = ${lin([[a, 'y(k)']])}`)}: cada passo multiplica por ${i(a)}. Depois de ${i('k')} passos, ${i('y(0)')} foi multiplicado por ${i(pt(a))}.`
    }) + passo(3, 'Função de transferência', {
      f: d('H(z) = \\frac{b}{z-a}'), fonte: '12-eds1, p. 6 (com b = 1) e p. 7 (o b multiplica h)',
      l: `<p>${i(`a = ${a}`)} e ${i(`b = ${b}`)}.</p>`, c: d(`H(z) = \\frac{${b}}{${menos(a)}}`),
      p: `É a transformada Z da resposta ao impulso, ${i('h(k) = b\\,a^{k-1}')} para ${i('k \\ge 1')}. O valor ${i('y(0)')} não entra aqui, ele já foi usado em ${i('y_o')}.`
    }) + passo(4, 'Transformada da entrada', {
      f: d(r === 1 ? '\\Z[1] = \\frac{z}{z-1}' : '\\Z[a^k] = \\frac{z}{z-a}'), fonte: `tabela_z, linha ${L}`,
      l: r === 1 ? `<p>${i(`u(k) = ${ut}`)}, um sinal constante.</p>` : `<p>${i(`u(k) = ${ut}`)}. O ${i('a')} desta linha é a base da <strong>entrada</strong>, aqui ${i(r)}.</p>`,
      c: d(`U(z) = \\frac{${num(A)}}{${menos(r)}}`), p: x.igual ? `Olhe a coincidência: a base da entrada é igual ao ${i('a')} do sistema, ${i(a)}. É isso que muda o passo 6.` : ''
    }) + passo(5, `Multiplicar para achar ${i('Y_p(z)')}`, {
      f: d('Y_p(z) = U(z) \\cdot H(z)'), fonte: '12-eds1, p. 6; tabela_z, parte II, linha 8 (convolução)',
      c: d(`Y_p(z) = \\frac{${num(A)}}{${menos(r)}} \\cdot \\frac{${b}}{${menos(a)}} = \\frac{${num(C)}}{${den}}`),
      p: `No tempo, ${i('y_p = u * h')}. A transformada Z troca a convolução por um produto, que é bem mais fácil.`
    }) + (x.igual ? passo(6, 'Voltar para k pela linha 7', {
      f: d('\\Z\\left[k\\,a^k\\right] = \\frac{az}{(z-a)^2} \\quad\\Rightarrow\\quad \\frac{z}{(z-a)^2} \\leftrightarrow \\frac{1}{a}\\,k\\,a^k = k\\,a^{k-1}'), fonte: 'tabela_z, linha 7, com os dois lados divididos por a',
      l: `<p>${i(`a = ${a}`)}. Na frente da fração está o ${i(C)}.</p>`,
      c: d(`Y_p(z) = ${C === 1 ? '' : C + ' \\cdot '}\\frac{z}{${fator(a)}^2} \\quad\\Rightarrow\\quad y_p(k) = ${ypT}`),
      p: `As duas raízes são iguais, então não dá para separar em duas frações simples. É o caso da raiz repetida, e ele sempre traz um ${i('k')} multiplicando. Cuidado com o expoente: a linha 7 tem um ${i('a')} em cima que a sua fração não tem. Dividir por ele baixa o expoente de ${i('k')} para ${i('k-1')}.`
    }) : passo(6, 'Separar em frações parciais e voltar para k', {
      f: d('\\frac{Y_p(z)}{z} = \\frac{A_1}{z-z_1} + \\frac{A_2}{z-z_2} \\qquad A_1 = (z-z_1)\\frac{N(z)}{D(z)}\\Big|_{z=z_1}'), fonte: '06-TZ, p. 15 e 16',
      l: `<p>${i(`z_1 = ${r}`)} (da entrada), ${i(`z_2 = ${a}`)} (do sistema) e ${i(`N(z) = ${C}`)}, porque dividir por ${i('z')} tirou o ${i('z')} de cima.</p>`,
      c: d(`A_1 = \\frac{${C}}{${menos(a)}}\\Big|_{z=${r}} = \\frac{${C}}{${r} ${op(a)}} ${ig(x.N)} \\qquad A_2 = \\frac{${C}}{${menos(r)}}\\Big|_{z=${a}} = \\frac{${C}}{${a} ${op(r)}} ${ig(-x.N)}`) +
        `<p>Devolvendo o ${i('z')} e usando a linha ${r === 1 ? '2 e a 6' : '6'} da tabela em cada pedaço:</p>` + d(`y_p(k) = ${ypT}`),
      p: `Os dois coeficientes saem sempre com sinais opostos, porque ${i('y_p(0) = 0')}: a entrada ainda não teve tempo de passar pelo delay.`
    })) + passo(7, 'Somar as duas partes', {
      f: d('y(k) = y_o(k) + y_p(k)'), fonte: '12-eds1, p. 5',
      c: (y0 !== 0 && !x.igual ? d(`y(k) = \\underbrace{${soma([ex(y0, a)])}}_{y_o} + \\underbrace{${ypT}}_{y_p}`) + `<p>Juntando os termos com ${i(pt(a))}: ${i(`${y0} ${op(R(x.N))} = ${R(x.M)}`)}.</p>` : '') + d(`y(k) = ${x.tex}`) +
        (x.igual ? `<p>Se a alternativa trouxer o mesmo expoente nos dois termos, use ${i(`${pt(a, 'k-1')} = ${pt(a)}/${par(a)}`)}: ${i(`${soma([[C, `k\\,${pt(a, 'k-1')}`]])} ${ca ? '=' : '\\approx'} ${soma([[R(C / a), `k\\,${pt(a)}`]])}`)}.</p>` : '')
    }) + passo(8, 'Conferir pela recorrência', {
      f: d(eq1(q)), fonte: 'a equação do enunciado',
      l: `<p>Na resposta, ${i(`y(0) = ${R(x.f(0))}`)}, que é o valor dado. Agora os próximos:</p>`, c: confere(ls, x.f),
      p: 'A recorrência não usa transformada nem tabela. Se ela e a fórmula dão os mesmos valores, a fórmula está certa.'
    }) + final(d(`y(k) = ${x.tex},\\quad k \\ge 0`));
  }

  /* ---------- equação característica ---------- */
  function raizes(n, q) {
    const { a1, a0, r1, r2 } = q, D = R(a1 * a1 - 4 * a0, 6), s = R(Math.sqrt(D), 6), dif = r1 !== r2;
    return passo(n, 'Equação característica', {
      f: d('x^2 + a_1 x + a_0 = 0 \\qquad x = \\frac{-a_1 \\pm \\sqrt{a_1^2 - 4a_0}}{2}'), fonte: '12-eds2, p. 3; fórmula de Bhaskara',
      l: `<p>${i(`a_1 = ${a1}`)} e ${i(`a_0 = ${a0}`)}, com o sinal que têm na equação.</p>`,
      c: d(`\\Delta = ${par(a1)}^2 - 4 \\cdot ${par(a0)} = ${R(a1 * a1, 6)} ${op(R(4 * a0, 6))} = ${D}${dif ? ` \\qquad \\sqrt{\\Delta} = ${s}` : ''}`) +
        (dif ? d(`r_1 = \\frac{${R(-a1, 6)} + ${s}}{2} = ${r1} \\qquad r_2 = \\frac{${R(-a1, 6)} - ${s}}{2} = ${r2}`) : d(`r = \\frac{-a_1}{2} = \\frac{${R(-a1, 6)}}{2} = ${r1}`)),
      p: (dif ? `${i('\\Delta > 0')}: duas raízes reais e diferentes. ` : `${i('\\Delta = 0')}: as duas raízes são iguais. `) +
        `Confira sem Bhaskara <span class="fonte">12-eds2, p. 3</span>: a soma das raízes é ${i(`-a_1 = ${R(-a1, 6)}`)} e o produto é ${i(`a_0 = ${a0}`)}.`
    });
  }

  /* ---------- 4. ED2: resposta ao impulso, raízes reais distintas ---------- */
  // q = {r1, r2, b, adv}, com r1 > r2. adv = 1: entrada b·u(k+1)
  function hed2(q0) {
    const q = ed2(q0), { r1, r2, b, adv } = q, C = b / R(r1 - r2, 6), e = adv ? 0 : 1;
    const f = k => (k < e ? 0 : C * (Math.pow(r1, k - e) - Math.pow(r2, k - e)));
    const E = adv ? 'k' : 'k-1';
    return { q, C, E, f, tex: soma([[R(C), pt(r1, E)], [-R(C), pt(r2, E)]]) };
  }
  function resHED2(q0) {
    const { q, C, E, f, tex } = hed2(q0), { a1, a0, r1, r2, b, adv } = q, df = R(r1 - r2, 6);
    const { ls } = recorre(q, delta, [0, 0], -2, 4), ap = Math.abs(C - R(C)) < 1e-9;
    return passo(1, 'Comparar com o modelo padrão', {
      f: d('y(k+2) + a_1\\,y(k+1) + a_0\\,y(k) = u(k)'), fonte: '12-eds2, p. 1',
      l: `<p>${i(`a_1 = ${a1}`)} e ${i(`a_0 = ${a0}`)}. A entrada não é ${i('u(k)')} puro: é ${i(lin([[b, adv ? 'u(k+1)' : 'u(k)']]))}.</p>`,
      p: `Primeiro achamos a resposta ao impulso do modelo padrão, com ${i('u(k)')} sozinho. O ${adv ? `${i(b)} e o ${i('k+1')} entram` : `${i(b)} entra`} depois, no passo 4.`
    }) + raizes(2, q) + passo(3, 'Resposta ao impulso do modelo padrão', {
      f: d('h(k) = \\frac{r_1^{k-1} - r_2^{k-1}}{r_1 - r_2}, \\quad k \\ge 1'), fonte: '12-eds2, p. 6 e 9, raízes reais distintas',
      l: `<p>${i(`r_1 = ${r1}`)}, ${i(`r_2 = ${r2}`)} e ${i(`r_1 - r_2 = ${r1} ${op(r2)} = ${df}`)}.</p>`,
      c: d(`h(k) = \\frac{${pt(r1, 'k-1')} - ${pt(r2, 'k-1')}}{${df}}`),
      p: 'As raízes decidem a fórmula. Duas reais diferentes dão duas exponenciais. Raízes iguais dariam um termo com k, e raízes complexas dariam um seno.'
    }) + passo(4, 'Ajustar para a entrada desta questão', {
      f: d(adv ? 'b\\,u(k+1) \\;\\Rightarrow\\; h_y(k) = b\\,h(k+1)' : 'b\\,u(k) \\;\\Rightarrow\\; h_y(k) = b\\,h(k)'), fonte: adv ? '12-eds2, p. 23 e 24' : '12-eds2, p. 23',
      l: `<p>${i(`b = ${b}`)}.${adv ? ` Trocando ${i('k')} por ${i('k+1')}, o expoente ${i('k-1')} vira ${i('k+1-1 = k')}.` : ''}</p>`,
      c: d(`h_y(k) = ${b} \\cdot \\frac{${pt(r1, E)} - ${pt(r2, E)}}{${df}}`),
      p: adv ? 'O sistema é linear e invariante no tempo. Uma entrada b vezes maior dá uma saída b vezes maior, e uma entrada adiantada um instante dá uma saída adiantada um instante.' : 'O sistema é linear: uma entrada b vezes maior dá uma saída b vezes maior. O expoente continua k − 1.'
    }) + passo(5, 'Fazer a divisão', {
      f: d('\\frac{b}{r_1 - r_2}'), fonte: 'passo 4', c: d(`\\frac{${b}}{${df}} ${ig(C)}`) + d(`h_y(k) ${ap ? '=' : '\\approx'} ${tex}`),
      p: Math.abs(C - 1) < 1e-9 ? 'O número da frente deu 1, por isso ele some da resposta.' : 'Esse número multiplica as duas exponenciais. A segunda fica com o sinal de menos que já estava na fórmula.'
    }) + passo(6, 'Conferir pela recorrência', {
      f: d(`h(k+2) = ${lin([[R(-a1, 6), 'h(k+1)'], [R(-a0, 6), 'h(k)'], [b, adv ? '\\delta(k+1)' : '\\delta(k)']])}`), fonte: 'a equação do enunciado, com u = δ',
      l: `<p>O sistema estava parado: ${i('h(-2) = h(-1) = 0')}. O impulso ${i(adv ? '\\delta(k+1)' : '\\delta(k)')} só vale 1 em ${i(adv ? 'k = -1' : 'k = 0')}.</p>`,
      c: confere(ls, f, 'h'), p: adv ? '' : `A fórmula vale a partir de ${i('k = 1')}. Em ${i('k = 0')} a saída é 0, porque o sistema ainda não reagiu.`
    }) + final(d(`h(k) ${ap ? '=' : '\\approx'} ${tex},\\quad k \\ge ${adv ? 0 : 1}`));
  }

  /* ---------- 5. ED2: resposta homogênea ---------- */
  // q = {r1, r2, y0, y1, b}; r1 = r2 no caso da prova. b só aparece no enunciado
  function yo(q0) {
    const q = ed2(q0), { r1, r2, y0, y1 } = q;
    if (r1 === r2) {
      const M = y0, N = y1 / r1 - y0, f = k => (M + N * k) * Math.pow(r1, k);
      return { q, M, N, f, tex: y0 === 0 ? soma([[y1, `k\\,${pt(r1, 'k-1')}`]]) : `(${soma([[M, ''], [R(N), 'k']])})${pt(r1)}` };
    }
    const C1 = (y1 - r2 * y0) / (r1 - r2), C2 = y0 - C1;
    return { q, C1, C2, f: k => C1 * Math.pow(r1, k) + C2 * Math.pow(r2, k), tex: soma([ex(C1, r1), ex(C2, r2)]) };
  }
  function resYo(q0) {
    const { q, M, N, C1, C2, f, tex } = yo(q0), { a1, a0, r1, r2, y0, y1, b } = q, rep = r1 === r2, df = R(r1 - r2, 6);
    const { ls } = recorre({ a1, a0, b: 0 }, () => 0, [y0, y1], 0, 3);
    const p1 = passo(1, 'Separar o que entra na conta', {
      f: d('y(k) = y_o(k) + y_p(k)'), fonte: '12-eds2, p. 15',
      l: `<p>${i(`a_1 = ${a1}`)}, ${i(`a_0 = ${a0}`)}, ${i(`y(0) = ${y0}`)} e ${i(`y(1) = ${y1}`)}.</p>`,
      p: `A pergunta é só sobre ${i('y_o')}, a resposta às condições iniciais com a entrada desligada. Então ${b ? `o ${i(lin([[b, 'u(k)']]))} do enunciado não entra em nenhuma conta` : `o lado direito da equação não entra em nenhuma conta`}: ele só mexe em ${i('y_p')}.`
    });
    const p4 = rep ? passo(4, 'Escolher a fórmula da resposta homogênea', {
      f: d('y_o(k) = h(k+1)\\,y(1) - a_0\\,h(k)\\,y(0)'), fonte: '12-eds2, p. 17',
      l: `<p>Do passo 3, trocando ${i('k')} por ${i('k+1')}: ${i('h(k+1) = k\\,r^{k-1}')}. E como ${i('a_0 = r \\cdot r = r^2')}: ${i('a_0\\,h(k) = r^2(k-1)r^{k-2} = (k-1)\\,r^k')}.</p>`,
      c: d('y_o(k) = k\\,r^{k-1}\\,y(1) - (k-1)\\,r^k\\,y(0)') + '<p>É a fórmula pronta de <span class="fonte">12-eds2, p. 20</span>, para raízes iguais.</p>',
      p: `O primeiro termo carrega ${i('y(1)')} e o segundo carrega ${i('y(0)')}. Se uma das condições iniciais for zero, o termo dela some.`
    }) : passo(4, 'Montar a resposta homogênea', {
      f: d('y_o(k) = h(k+1)\\,y(1) - a_0\\,h(k)\\,y(0)'), fonte: '12-eds2, p. 17',
      l: `<p>Do passo 3: ${i('h(k+1) = \\frac{r_1^k - r_2^k}{r_1 - r_2}')}. Como ${i('a_0 = r_1 r_2')}, temos ${i('a_0\\,r_1^{k-1} = r_2\\,r_1^k')} e ${i('a_0\\,r_2^{k-1} = r_1\\,r_2^k')}.</p>`,
      c: d('y_o(k) = \\frac{[y(1) - r_2\\,y(0)]\\,r_1^k - [y(1) - r_1\\,y(0)]\\,r_2^k}{r_1 - r_2}'),
      p: 'Juntamos o que multiplica cada exponencial. Assim só falta calcular dois números.'
    });
    const p5 = rep ? passo(5, 'Substituir os valores', {
      f: d('y_o(k) = k\\,r^{k-1}\\,y(1) - (k-1)\\,r^k\\,y(0)'), fonte: 'passo 4',
      l: `<p>${i(`r = ${r1}`)}, ${i(`y(1) = ${y1}`)} e ${i(`y(0) = ${y0}`)}.</p>`,
      c: d(`y_o(k) = k\\,${pt(r1, 'k-1')} \\cdot ${par(y1)} - (k-1)${pt(r1)} \\cdot ${par(y0)}`) + (y0 === 0 ? d(`y_o(k) = ${tex}`)
        : `<p>Para juntar, use ${i(`${pt(r1, 'k-1')} = ${pt(r1)}/${par(r1)}`)}. O primeiro termo vira ${i(`\\frac{${y1}}{${r1}}\\,k\\,${pt(r1)} = ${soma([[R(y1 / r1), `k\\,${pt(r1)}`]])}`)}, e o segundo, ${i(`${soma([[-y0, `k\\,${pt(r1)}`], [y0, pt(r1)]])}`)}:</p>` + d(`y_o(k) = ${tex}`)),
      p: y0 === 0 ? `Como ${i('y(0) = 0')}, sobrou um termo só. Ele traz o ${i('k')} na frente, marca registrada da raiz repetida, e o expoente é ${i('k-1')}.` : `A forma ${i('(M + Nk)\\,r^k')} é a de toda resposta homogênea com raízes iguais.`
    }) : passo(5, 'Substituir os valores', {
      f: d('C_1 = \\frac{y(1) - r_2\\,y(0)}{r_1 - r_2} \\qquad C_2 = -\\,\\frac{y(1) - r_1\\,y(0)}{r_1 - r_2}'), fonte: 'passo 4, com um nome para cada coeficiente',
      l: `<p>${i(`r_1 = ${r1}`)}, ${i(`r_2 = ${r2}`)}, ${i(`r_1 - r_2 = ${df}`)}, ${i(`y(0) = ${y0}`)} e ${i(`y(1) = ${y1}`)}.</p>`,
      c: d(`C_1 = \\frac{${y1} - ${par(r2)} \\cdot ${par(y0)}}{${df}} = \\frac{${R(y1 - r2 * y0)}}{${df}} ${ig(C1)} \\qquad C_2 = -\\,\\frac{${y1} - ${par(r1)} \\cdot ${par(y0)}}{${df}} = -\\,\\frac{${R(y1 - r1 * y0)}}{${df}} ${ig(C2)}`) + d(`y_o(k) = ${tex}`),
      p: `Conferência rápida: ${i(`C_1 + C_2 = ${R(C1 + C2)}`)}, que tem de ser ${i('y(0)')}.`
    });
    return p1 + raizes(2, q) + passo(3, 'Resposta ao impulso do modelo padrão', {
      f: d(rep ? 'h(k) = (k-1)\\,r^{k-2}, \\quad k \\ge 1' : 'h(k) = \\frac{r_1^{k-1} - r_2^{k-1}}{r_1 - r_2}, \\quad k \\ge 1'), fonte: `12-eds2, p. 6 e 9, raízes reais ${rep ? 'iguais' : 'distintas'}`,
      l: rep ? `<p>${i(`r = ${r1}`)}, a raiz dupla.</p>` : `<p>${i(`r_1 = ${r1}`)} e ${i(`r_2 = ${r2}`)}.</p>`,
      p: `Ela aparece aqui porque a resposta homogênea é montada com ${i('h')}. Por isso as raízes vêm antes de tudo.`
    }) + p4 + p5 + passo(6, 'Conferir pela recorrência', {
      f: d(`y(k+2) = ${lin([[R(-a1, 6), 'y(k+1)'], [R(-a0, 6), 'y(k)']])}`), fonte: 'a equação do enunciado, com a entrada em zero',
      l: `<p>Na resposta, ${i(`y_o(0) ${ig(f(0))}`)} e ${i(`y_o(1) ${ig(f(1))}`)}, que são os valores dados. Agora os próximos:</p>`, c: confere(ls, f),
      p: `Se ${i('y(0)')}, ${i('y(1)')} e mais dois valores batem, a resposta está certa.`
    }) + final(d(`y_o(k) = ${tex},\\quad k \\ge 0`));
  }

  Object.assign(g.Resolve, { R, ig, pt, lin, eq1, eq2, ed2, recorre, delta2: delta, serieC, eqDiag, ed1, hed2, yo,
    resRec, resSerie, resDiag, resED1, resHED2, resYo });
})(typeof window !== 'undefined' ? window : globalThis);
