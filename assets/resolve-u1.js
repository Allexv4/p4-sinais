/* Resolvedores da unidade 1: recebem os números da questão e devolvem a resolução completa,
   sempre no formato fórmula geral -> letras -> contas. Usados nas provas, no simulado e nos treinos. */
(function (g) {
  'use strict';
  const { passo, final } = g.Curso;

  /* ---------- escrita em LaTeX ---------- */
  const d = s => `\\[${s}\\]`, i = s => `\\(${s}\\)`;
  const par = x => (Number(x) < 0 ? `(${x})` : `${x}`);
  const op = x => `${x < 0 ? '+' : '-'} ${Math.abs(x)}`; // "menos x", já com o sinal resolvido
  // soma([[3,'a'],[-1,'b'],[2,'']]) -> "3a - b + 2"
  function soma(ts) {
    let s = '';
    ts.filter(t => t[0] !== 0).forEach(([c, corpo]) => {
      const m = Math.abs(c);
      const txt = !corpo ? String(m) : m === 1 ? corpo : m + (/^[\d(]/.test(corpo) ? ' \\cdot ' : /^\\frac/.test(corpo) ? '\\,' : '') + corpo;
      s += s ? (c < 0 ? ' - ' : ' + ') + txt : (c < 0 ? '-' : '') + txt;
    });
    return s || '0';
  }
  const zn = e => (e === 0 ? '' : e === 1 ? 'z' : e < 0 ? `z^{${e}}` : `z^${e}`);
  const poli = (cs, grau) => soma(cs.map((c, j) => [c, zn(grau - j)]));
  const menos = r => (r === 0 ? 'z' : r < 0 ? `z + ${-r}` : `z - ${r}`);
  const fator = r => (r === 0 ? 'z' : `(${menos(r)})`);
  const vet = (v, o) => '(' + v.map((x, j) => (j === o ? `\\mathbf{${x}}` : x)).join(',\\; ') + ')';
  const delta = k0 => `\\delta(k${k0 === 0 ? '' : k0 > 0 ? ' - ' + k0 : ' + ' + -k0})`;
  const impulsos = ts => soma(ts.map(t => [t.c, delta(t.k0)]));

  /* ---------- contas ---------- */
  const mult = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, p) => b.forEach((y, q) => { r[p + q] += x * y; })); return r; };
  function conv(u, ou, h, oh, k) {
    const ls = [];
    u.forEach((x, p) => { const n = p - ou, m = k - n, q = m + oh; if (q >= 0 && q < h.length) ls.push({ n, u: x, m, h: h[q], p: x * h[q] || 0 }); });
    return { ls, v: ls.reduce((s, l) => s + l.p, 0) };
  }
  function vetorDe(ts) {
    const m = {}; ts.forEach(t => { m[t.k0] = (m[t.k0] || 0) + t.c; });
    const ks = Object.keys(m).map(Number), a = Math.min(0, ...ks), b = Math.max(0, ...ks), v = [];
    for (let k = a; k <= b; k++) v.push(m[k] || 0);
    return { v, o: -a, de: a, ate: b, m };
  }
  const proxResto = (r, q, D) => r.slice(1).concat(0).map((x, j) => x - q * (j + 1 < D.length ? D[j + 1] : 0) || 0);
  // primeiros n valores de f, pela divisão de N por D
  function serie(N, D, n) {
    let r = Array(D.length - N.length).fill(0).concat(N); const f = [];
    for (let t = 0; t < n; t++) { const q = r[0]; f.push(q); r = proxResto(r, q, D); }
    return f;
  }

  /* ---------- 1. soma de impulsos -> vetor ---------- */
  function resImpulsos(ts) {
    const { v, o, de, m } = vetorDe(ts), neg = ts.find(t => t.k0 < 0), ks = v.map((_, j) => j + de);
    const buracos = ks.filter(k => !(k in m) && k !== 0);
    const conta = k0 => (k0 === 0 ? 'k = 0' : k0 > 0 ? `k - ${k0} = 0 \\Rightarrow k = ${k0}` : `k + ${-k0} = 0 \\Rightarrow k = ${k0}`);
    return passo(1, 'Descobrir em que instante está cada impulso', {
      f: d('\\delta(k - k_0) = \\begin{cases}1; & k = k_0\\\\ 0; & k \\neq k_0\\end{cases}'), fonte: '03-OpSin-d, p. 4',
      l: `<p>${i('k_0')} é o instante que zera o parêntese. O número na frente do ${i('\\delta')} é o valor do sinal nesse instante.</p>`,
      c: '<div class="rola"><table><tr><th>termo</th><th>zerar o parêntese</th><th>valor</th></tr>' +
        ts.map(t => `<tr><td>${i(soma([[t.c, delta(t.k0)]]))}</td><td>${i(conta(t.k0))}</td><td>${i(`u(${t.k0}) = ${t.c}`)}</td></tr>`).join('') + '</table></div>',
      p: `O impulso só vale 1 no ponto em que o parêntese dá zero.${neg ? ` Por isso ${i(delta(neg.k0))} fica em ${i(`k = ${neg.k0}`)}: é ${i(`${neg.k0} + ${-neg.k0}`)} que dá zero.` : ''}`
    }) + passo(2, 'Colocar os valores em ordem de k', {
      f: d('u(k) = \\sum_{j=-\\infty}^{+\\infty} u(j)\\,\\delta(k - j)'), fonte: '03-OpSin-d, p. 4, com u no lugar de f',
      l: `<p>${i('u(j)')} é o número que multiplica o impulso parado em ${i('j')}. Aqui ${i('j')} é só o contador da soma, não é ${i('\\sqrt{-1}')}.</p>`,
      c: `<div class="rola"><table class="sinal"><tr><th>k</th>${ks.map(k => `<th${k === 0 ? ' class="o"' : ''}>${i(k)}</th>`).join('')}</tr><tr><td>u(k)</td>${ks.map((k, j) => `<td${k === 0 ? ' class="o"' : ''}>${i(v[j])}</td>`).join('')}</tr></table></div>` +
        (buracos.length ? `<p>Não há impulso em ${i(`k = ${buracos.join(',\\ ')}`)}, então ali o valor é 0, e ele precisa aparecer.</p>` : '') +
        (!(0 in m) ? `<p>Não há termo ${i('\\delta(k)')}, então ${i('u(0) = 0')}.</p>` : ''),
      p: 'O vetor segue a ordem crescente de k. A ordem em que os termos aparecem no enunciado não importa.'
    }) + passo(3, 'Escrever o vetor e marcar a origem', {
      f: d('u = (\\ldots,\\ u(-1),\\ \\mathbf{u(0)},\\ u(1),\\ u(2),\\ \\ldots)'), fonte: '02-ss, p. 4; o negrito vem do enunciado',
      l: `<p>A origem é ${i('u(0)')}, o número que acompanha ${i('\\delta(k)')}. Aqui, ${i(`u(0) = ${v[o]}`)}.</p>`,
      c: d(`u = ${vet(v, o)}`)
    });
  }

  /* ---------- 2. convolução de vetores em um ponto ---------- */
  function regua(nome, v, o, cor) {
    return `<div class="rola"><table class="sinal"><tr><th>k</th>${v.map((_, j) => `<th${j === o ? ' class="o"' : ''}>${i(j - o)}</th>`).join('')}</tr>` +
      `<tr><td>${nome}(k)</td>${v.map((x, j) => `<td class="${cor}${j === o ? ' o' : ''}">${i(x)}</td>`).join('')}</tr></table></div>`;
  }
  function resConv(u, ou, h, oh, K) {
    const a = -ou, b = u.length - 1 - ou, c = -oh, e = h.length - 1 - oh, { ls, v } = conv(u, ou, h, oh, K);
    const n0 = Math.max(a, K - e), n1 = Math.min(b, K - c), outra = conv(h, oh, u, ou, K);
    const antes = oh > 0 ? `h(-1) = ${h[oh - 1]}` : ou > 0 ? `u(-1) = ${u[ou - 1]}` : '';
    const curta = `de ${i('n = 0')} até ${i('n = k')} <span class="fonte">04-conv_d, p. 6</span>`;
    return passo(1, 'Escrever o índice de cada valor', {
      f: d('u = (\\ldots,\\ u(-1),\\ \\mathbf{u(0)},\\ u(1),\\ \\ldots)'), fonte: '02-ss, p. 4; o negrito vem do enunciado',
      l: `<p>O negrito é ${i('k = 0')}. Para a direita conte 1, 2, 3; para a esquerda, −1, −2, −3. O mesmo vale para ${i('h')}.</p>`,
      c: regua('u', u, ou, 'u') + regua('h', h, oh, 'h'),
      p: 'A fórmula da convolução pede os valores pelo índice. Sem esta régua é fácil tratar o primeiro número como se fosse a origem.'
    }) + passo(2, 'Escolher a fórmula e achar os n que contam', {
      f: d('(u * h)(k) = \\sum_{n=-\\infty}^{+\\infty} u(n)\\,h(k - n)'), fonte: '04-conv_d, p. 4',
      l: `<p>${i(`k = ${K}`)} é o ponto pedido e fica fixo. ${i('n')} é o contador. ${i('u')} tem valores dos índices ${i(a)} a ${i(b)}; ${i('h')}, dos índices ${i(c)} a ${i(e)}.</p>`,
      c: `<p>O índice de ${i('h')} é ${i(`k - n = ${K} - n`)}, e ele precisa cair dentro de ${i('h')}:</p>` +
        d(`${c} \\le ${K} - n \\le ${e}`) + (K === 0 ? '' : `<p>${K > 0 ? `Subtraindo ${i(K)}` : `Somando ${i(-K)}`} nas três partes:</p>` + d(`${c - K} \\le -n \\le ${e - K}`)) +
        `<p>Trocando o sinal das três partes, a desigualdade se inverte:</p>` + d(`${K - e} \\le n \\le ${K - c}`) +
        `<p>Juntando com os índices de ${i('u')}, ${i(`${a} \\le n \\le ${b}`)}, sobra de ${i(`n = ${n0}`)} até ${i(`n = ${n1}`)}.</p>`,
      p: `Fora desse intervalo um dos dois fatores é zero e o produto não muda a soma. ` + (antes
        ? `Aqui não serve a soma curta, ${curta}: ela exige sinais nulos antes da origem, e ${i(antes)} está antes da origem.`
        : `Como os dois sinais são nulos antes da origem, dá no mesmo que usar a soma curta, ${curta}.`)
    }) + passo(3, 'Montar os produtos', {
      f: d('u(n) \\cdot h(k - n)'), fonte: 'termo geral da soma do passo 2',
      l: `<p>${i(`k = ${K}`)} em todas as linhas; só ${i('n')} muda.</p>`,
      c: `<div class="rola"><table class="num"><tr><th>${i('n')}</th><th>${i('u(n)')}</th><th>${i(`${K} - n`)}</th><th>${i(`h(${K} - n)`)}</th><th>produto</th></tr>` +
        ls.map(l => `<tr><td>${i(l.n)}</td><td class="u">${i(l.u)}</td><td>${i(`${K} - ${par(l.n)} = ${l.m}`)}</td><td class="h">${i(l.h)}</td><td>${i(`${par(l.u)} \\cdot ${par(l.h)} = ${l.p}`)}</td></tr>`).join('') + '</table></div>',
      p: `Cada linha é um termo da soma. Enquanto ${i('n')} anda para a direita, o índice de ${i('h')} anda para a esquerda. Em toda linha os dois índices somam ${i(K)}.`
    }) + passo(4, 'Somar', {
      f: d(`(u * h)(${K}) = \\sum_{n=${n0}}^{${n1}} u(n)\\,h(${K} - n)`), fonte: 'passo 2, só com os n que contam',
      c: d(`(u * h)(${K}) = ${soma(ls.map(l => [l.p, '']))}${ls.filter(l => l.p).length > 1 ? ` = ${v}` : ''}`)
    }) + `<div class="conferir"><p><strong>Conferência.</strong> A convolução é comutativa, ${i('u * h = h * u')} <span class="fonte">04-conv_d, p. 5</span>. Trocando os papéis, o contador anda em ${i('h')} e o resultado tem de ser o mesmo:</p>` +
      d(`\\sum_n h(n)\\,u(${K} - n) = ${outra.ls.map(l => `${par(l.u)} \\cdot ${par(l.h)}`).join(' + ')} = ${outra.v}`) + '</div>';
  }

  /* ---------- 3. a^k * a^k ---------- */
  // a = {tex, v, den}; A e B são as constantes na frente
  const baseTex = a => (/^\d+$/.test(a.tex) ? `(${a.tex})` : `\\left(${a.tex}\\right)`);
  const nfrac = (x, den) => (Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : `${x < 0 ? '-' : ''}\\frac{${Math.round(Math.abs(x * den))}}{${den}}`);
  const cte = x => (x === 1 ? '' : x + ' \\cdot ');
  function resExpo(a, A, B) {
    const b = baseTex(a), C = A * B, nt = x => nfrac(x, a.den), pn = x => (x < 0 ? `\\left(${nt(x)}\\right)` : nt(x));
    return passo(1, 'Escolher a soma certa', {
      f: d('(g * h)(k) = \\sum_{n=0}^{k} g(n)\\,h(k - n),\\quad k \\ge 0'), fonte: '04-conv_d, p. 6',
      l: `<p>${i(`g(n) = ${cte(A)}${b}^n`)}. Para ${i('h(k - n)')}, troque ${i('k')} por ${i('k - n')} em ${i('h(k)')}: ${i(`h(k - n) = ${cte(B)}${b}^{k-n}`)}.</p>`,
      c: d(`(g * h)(k) = \\sum_{n=0}^{k} ${cte(A)}${b}^n \\cdot ${cte(B)}${b}^{k-n}`),
      p: `Os dois sinais são 0 para ${i('k < 0')}. Se ${i('n < 0')}, ${i('g(n) = 0')}; se ${i('n > k')}, o índice ${i('k - n')} fica negativo e ${i('h(k-n) = 0')}. Sobram os termos de ${i('n = 0')} até ${i('n = k')}.`
    }) + passo(2, 'Juntar as potências', {
      f: d('a^x \\cdot a^y = a^{x+y}'), fonte: 'regra de potências, usada em 04-conv_d, p. 11',
      l: `<p>${i(`a = ${a.tex}`)}, ${i('x = n')}, ${i('y = k - n')}.</p>`,
      c: d(`${b}^n \\cdot ${b}^{k-n} = ${b}^{n + k - n} = ${b}^k`) + (C !== 1 ? `<p>Com as constantes: ${i(`${A} \\cdot ${B} \\cdot ${b}^k = ${C} \\cdot ${b}^k`)}.</p>` : ''),
      p: `O ${i('n')} cancelou, então todos os termos da soma são iguais a ${i(`${cte(C)}${b}^k`)} e esse valor pode sair do somatório. A base não muda: somam-se os expoentes, não as bases.`
    }) + passo(3, 'Contar os termos', {
      f: d('\\sum_{n=0}^{k} 1 = k + 1'), fonte: '04-conv_d, p. 12, caso x = 1',
      c: d(`(g * h)(k) = ${cte(C)}${b}^k\\,\\underbrace{(1 + 1 + \\cdots + 1)}_{k+1 \\text{ termos}} = ${cte(C)}(k + 1)${b}^k`),
      p: `De ${i('n = 0')} até ${i('n = k')} há ${i('k + 1')} números, porque o zero também conta. Com ${i('k = 2')}: ${i('n = 0, 1, 2')}, três termos.`
    }) + passo(4, 'Conferir com k = 0 e k = 1', {
      f: d('(g * h)(0) = g(0)h(0)') + d('(g * h)(1) = g(0)h(1) + g(1)h(0)'), fonte: 'fórmula do passo 1 com k = 0 e k = 1',
      l: `<p>${i(`g(0) = ${A}`)}, ${i(`h(0) = ${B}`)}, ${i(`g(1) = ${nt(A * a.v)}`)}, ${i(`h(1) = ${nt(B * a.v)}`)}.</p>`,
      c: `<p>Pela definição: ${i(`(g*h)(0) = ${A} \\cdot ${B} = ${C}`)} e ${i(`(g*h)(1) = ${A} \\cdot ${pn(B * a.v)} + ${pn(A * a.v)} \\cdot ${B} = ${nt(2 * C * a.v)}`)}.</p>` +
        `<p>Pela resposta: ${i(`${cte(C)}(0 + 1)${b}^0 = ${C}`)} e ${i(`${cte(C)}(1 + 1)${b}^1 = ${nt(2 * C * a.v)}`)}. Bate.</p>`
    }) + final(d(`(g * h)(k) = ${cte(C)}(k + 1)${b}^k,\\quad k \\ge 0`));
  }

  /* ---------- 4. a^k sen(kφ) e a^k cos(kφ) ---------- */
  const ANG = {
    30: { t: '\\pi/6', c: 0.866, s: 0.5 }, 45: { t: '\\pi/4', c: 0.707, s: 0.707 }, 60: { t: '\\pi/3', c: 0.5, s: 0.866 },
    120: { t: '2\\pi/3', c: -0.5, s: 0.866 }, 135: { t: '3\\pi/4', c: -0.707, s: 0.707 }, 150: { t: '5\\pi/6', c: -0.866, s: 0.5 }
  };
  const f3 = x => x.toFixed(3);
  const alfaOmega = (a, gr) => ({ al: a * ANG[gr].c, om: a * ANG[gr].s });
  const zal = al => `z ${al >= 0 ? '-' : '+'} ${f3(Math.abs(al))}`;
  const quad = (al, om) => `(${zal(al)})^2 + (${f3(om)})^2`;
  const fracSen = (al, om) => `\\frac{(${f3(om)})z}{${quad(al, om)}}`;
  const fracCos = (al, om) => `\\frac{z(${zal(al)})}{${quad(al, om)}}`;
  function resSenz(a, gr, tipo) {
    const A = ANG[gr], { al, om } = alfaOmega(a, gr), sen = tipo === 'sen', fn = sen ? '\\sen' : '\\cos', L = sen ? 8 : 9;
    const geral = sen ? '\\frac{z\\omega}{(z - \\alpha)^2 + \\omega^2}' : '\\frac{z(z - \\alpha)}{(z - \\alpha)^2 + \\omega^2}';
    return passo(1, 'Achar a linha da tabela', {
      f: d(`\\Z\\left[a^k ${fn}(k\\phi)\\right] = ${geral}`), fonte: `tabela_z, parte I, linha ${L}`,
      l: `<p>Comparando ${i(`(${a})^k ${fn}(k${A.t})`)} com ${i(`a^k ${fn}(k\\phi)`)}: ${i(`a = ${a}`)} e ${i(`\\phi = ${A.t}`)}, que é o que multiplica ${i('k')}.</p>`,
      p: sen ? 'O sinal é uma exponencial vezes um seno, e esse é o formato da linha 8. A linha 9 tem o mesmo denominador, mas é a do cosseno.' : 'O sinal é uma exponencial vezes um cosseno, e esse é o formato da linha 9. A linha 8 tem o mesmo denominador, mas é a do seno.'
    }) + passo(2, 'Calcular α e ω', {
      f: d('\\alpha = a\\cos\\phi \\qquad \\omega = a\\,\\sen\\phi'), fonte: `tabela_z, linha ${L}; 06-TZ, p. 20`,
      l: `<p>${i(`a = ${a}`)}, ${i(`\\cos(${A.t}) = ${f3(A.c)}`)} e ${i(`\\sen(${A.t}) = ${f3(A.s)}`)}.</p>`,
      c: d(`\\alpha = ${a} \\cdot ${par(f3(A.c))} = ${f3(al)}`) + d(`\\omega = ${a} \\cdot ${f3(A.s)} = ${f3(om)}`),
      p: 'α é a parte horizontal do ponto de raio a e ângulo φ, por isso leva o cosseno. ω é a parte vertical, por isso leva o seno.'
    }) + passo(3, 'Substituir na linha da tabela', {
      f: d(`F(z) = ${geral}`), fonte: `tabela_z, linha ${L}`,
      l: `<p>${i(al >= 0 ? `z - \\alpha = z - ${f3(al)}` : `z - \\alpha = z - (${f3(al)}) = z + ${f3(-al)}`)} e ${i(`\\omega = ${f3(om)}`)}.</p>`,
      c: d(`F(z) = ${sen ? fracSen(al, om) : fracCos(al, om)}`),
      p: sen ? 'No seno, o numerador é ω vezes z. O ω não pode faltar.' : 'No cosseno, o numerador é z vezes o mesmo (z − α) do denominador. Não há ω em cima.'
    }) + passo(4, sen ? 'Conferir com f(0) e f(1)' : 'Conferir com f(0)', {
      f: d('F(z) = f(0) + f(1)z^{-1} + f(2)z^{-2} + \\cdots'), fonte: '06-TZ, p. 1 e p. 13',
      c: sen ? `<p>Pelo sinal: ${i('f(0) = a^0\\,\\sen 0 = 0')} e ${i(`f(1) = ${a}\\,\\sen(${A.t}) = ${f3(om)}`)}.</p><p>Pela fração: dividindo os termos de maior grau, ${i(`\\dfrac{${f3(om)}\\,z}{z^2} = ${f3(om)}\\,z^{-1}`)}. Não há termo sem ${i('z')}, logo ${i('f(0) = 0')}; e ${i(`f(1) = ${f3(om)}`)}. Bate.</p>`
        : `<p>Pelo sinal: ${i('f(0) = a^0\\cos 0 = 1')}.</p><p>Pela fração: dividindo os termos de maior grau, ${i('\\dfrac{z^2}{z^2} = 1')}, logo ${i('f(0) = 1')}. Bate.</p>`,
      p: sen ? 'Isso separa o seno do cosseno na hora: o seno começa em 0, então em cima não pode haver z².' : 'Isso separa o cosseno do seno na hora: o cosseno começa em 1, então em cima precisa haver z².'
    }) + final(d(`F(z) = ${sen ? fracSen(al, om) : fracCos(al, om)}`));
  }

  /* ---------- 5. Z inversa por frações parciais ---------- */
  // F(z) = c z^m / D(z).  raiz dupla: {c, m, s (raiz simples), b (raiz dupla)}   distintas: {c, m, r: [z1, z2]}
  function ehPot(A, r) { if (r < 2) return -1; let e = 0, x = Math.abs(A); while (x > 1 && x % r === 0) { x /= r; e++; } return x === 1 ? e : -1; }
  const pot = r => (r < 0 ? `(${r})^k` : `${r}^k`);
  function exp1(A, r) { // A·r^k, juntando as potências quando dá
    if (r === 1) return [A, ''];
    const e = ehPot(A, r);
    return e > 0 ? [Math.sign(A), `${r}^{k+${e}}`] : [A, pot(r)];
  }
  function dados(q) {
    const { c, m } = q, N = [c].concat(Array(m).fill(0));
    if (q.r) {
      const [z1, z2] = q.r, G = (x, y) => c * Math.pow(x, m - 1) / (x - y), A1 = G(z1, z2), A2 = G(z2, z1);
      const ord = [[A1, z1], [A2, z2]].sort((x, y) => Math.abs(y[1]) - Math.abs(x[1]) || y[1] - x[1]);
      return { A1, A2, N, D: mult([1, -z1], [1, -z2]), f: k => A1 * Math.pow(z1, k) + A2 * Math.pow(z2, k), tex: soma(ord.map(([A, r]) => exp1(A, r))) };
    }
    const { s, b } = q, A = c * Math.pow(s, m - 1) / Math.pow(s - b, 2), B0 = c * Math.pow(b, m - 1) / (b - s);
    const dp = m === 1 ? 0 : c * (m - 1) * Math.pow(b, m - 2), B1 = (dp * (b - s) - c * Math.pow(b, m - 1)) / Math.pow(b - s, 2);
    const kk = b === 1 ? [B0, 'k'] : [B0 / b, `k\\,${pot(b)}`];
    const ts = s === 1 ? [kk, exp1(B1, b), [A, '']] : [exp1(A, s), kk, exp1(B1, b)];
    return { A, B0, B1, N, D: mult(mult([1, -b], [1, -b]), [1, -s]), f: k => A * Math.pow(s, k) + B0 / b * k * Math.pow(b, k) + B1 * Math.pow(b, k), tex: soma(ts) };
  }
  const numer = (c, e) => soma([[c, zn(e)]]);
  const denom = q => (q.r ? fator(q.r[0]) + fator(q.r[1]) : `${fator(q.b)}^2${fator(q.s)}`);
  const Ftex = q => `\\frac{${numer(q.c, q.m)}}{${denom(q)}}`;
  const conta = (c, e, x) => (e === 0 ? String(c) : `${c === 1 ? '' : c + ' \\cdot '}${par(x)}${e > 1 ? '^' + e : ''}`); // c·x^e com números

  function divisao(N, D, n) {
    const G = D.length - 1, ord = ['1º', '2º', '3º', '4º'], Dt = poli(D, G);
    let r = Array(D.length - N.length).fill(0).concat(N), s = '';
    for (let t = 0; t < n; t++) {
      const q = r[0], topo = G - t, novo = proxResto(r, q, D), tq = soma([[q, zn(-t)]]);
      if (q === 0) s += `<p>${ord[t]} termo: não há ${i(zn(topo))} para dividir, então ${i(`f(${t}) = 0`)}.</p>`;
      else s += `<p>${ord[t]} termo: ${i(`\\dfrac{${soma([[q, zn(topo)]])}}{${zn(G)}} = ${tq}`)}, logo ${i(`f(${t}) = ${q}`)}.` +
        (t < n - 1 ? ' Resto:</p>' + d(`${t ? `(${poli(r, topo)})` : poli(r, topo)} - ${q < 0 ? `(${tq})` : tq === '1' ? '' : tq}(${Dt}) = ${poli(novo, topo - 1)}`) : '</p>');
      r = novo;
    }
    return s;
  }
  function passoConfere(n, q, x) {
    const aberto = q.r ? `${denom(q)} = ${poli(x.D, 2)}` : `(${poli([1, -2 * q.b, q.b * q.b], 2)})(${menos(q.s)}) = ${poli(x.D, 3)}`;
    return passo(n, 'Conferir com os primeiros valores', {
      f: d('F(z) = \\frac{N(z)}{D(z)} = f(0) + f(1)z^{-1} + f(2)z^{-2} + \\cdots'), fonte: '06-TZ, p. 13 e 14, divisão polinomial',
      l: `<p>Aqui a fração é a ${i('F(z)')} do enunciado, sem dividir por ${i('z')}: ${i(`N(z) = ${numer(q.c, q.m)}`)} e</p>` + d(`D(z) = ${aberto}`),
      c: divisao(x.N, x.D, 3) + `<p>Pela resposta: ${i(`f(0) = ${x.f(0)}`)}, ${i(`f(1) = ${x.f(1)}`)}, ${i(`f(2) = ${x.f(2)}`)}. Bate.</p>`,
      p: 'A divisão não usa nenhum dos coeficientes calculados. Se um deles estivesse errado, os valores não bateriam.'
    });
  }
  const nl = (L, r) => `linha ${L}, com a = ${String(r).replace('-', '−')}`;
  function tabInv(r, dupla) { // linha da tabela usada para a raiz r
    if (!dupla) return r === 1 ? ['\\frac{z}{z - 1} \\leftrightarrow 1', 'linha 2'] : [`\\frac{z}{${menos(r)}} \\leftrightarrow ${pot(r)}`, nl(6, r)];
    return r === 1 ? ['\\frac{z}{(z-1)^2} \\leftrightarrow k', 'linha 3'] : [`\\frac{z}{${fator(r)}^2} = \\frac{1}{${r}} \\cdot \\frac{${r}z}{${fator(r)}^2} \\leftrightarrow \\frac{1}{${r}}\\,k\\,${pot(r)}`, nl(7, r)];
  }
  const tabelaInv = ls => `<div class="rola"><table><tr><th>par da tabela</th><th>tabela_z, parte I</th></tr>${ls.map(l => `<tr><td>${i('\\displaystyle ' + l[0])}</td><td>${l[1]}</td></tr>`).join('')}</table></div>`;
  const juntaPot = ps => ps.filter(([A, r]) => ehPot(A, r) > 0).map(([A, r]) => {
    const e = ehPot(A, r);
    return `<p>Juntando as potências: ${i(`${Math.abs(A)} \\cdot ${r}^k = ${r}^${e} \\cdot ${r}^k = ${r}^{k+${e}}`)}.</p>`;
  }).join('');
  // f(k) logo depois da tabela, antes de simplificar: cada pedaço com o seu coeficiente na frente
  const cru = ts => '<p>Trocando cada pedaço pelo seu par da tabela:</p>' + d('f(k) = ' + ts.map(([A, t], n) => (n ? (A < 0 ? ' - ' : ' + ') : A < 0 ? '-' : '') + `${Math.abs(A)} \\cdot ${t}`).join(''));
  const passoDivZ = q => passo(1, 'Dividir os dois lados por z', {
    f: d('\\frac{F(z)}{z} = \\frac{N(z)}{D(z)}'), fonte: '06-TZ, p. 15',
    l: `<p>${i(`F(z) = ${Ftex(q).replace('\\frac', '\\dfrac')}`)}. Dividir por ${i('z')} tira um ${i('z')} do numerador: ${i(`${numer(q.c, q.m)} \\div z = ${numer(q.c, q.m - 1)}`)}.</p>`,
    c: d(`\\frac{F(z)}{z} = \\frac{${numer(q.c, q.m - 1)}}{${denom(q)}}`) + `<p>Então ${i(`N(z) = ${numer(q.c, q.m - 1)}`)} e ${i(`D(z) = ${denom(q)}`)}.</p>`,
    p: 'As linhas da tabela têm um z no numerador, como z/(z − a). Guardamos esse z agora e o devolvemos no fim, para cada pedaço ficar igual a uma linha da tabela.'
  });
  function resDistintas(q) {
    const x = dados(q), { c, m } = q, [z1, z2] = q.r, Nt = numer(c, m - 1);
    const coef = (n, j, a, b, A) => passo(n, `Calcular A${j === 1 ? '₁' : '₂'}`, {
      f: d(`A_${j} = (z - z_${j}) \\cdot \\frac{N(z)}{D(z)} \\Big|_{z = z_${j}}`), fonte: '06-TZ, p. 16 e 17',
      l: `<p>${i(`z_${j} = ${a}`)}. O fator ${i(fator(a))} cancela com o do denominador e sobra ${i(fator(b))} embaixo.</p>`,
      c: d(`A_${j} = \\frac{${Nt}}{${menos(b)}} \\Big|_{z = ${a}} = \\frac{${conta(c, m - 1, a)}}{${a} ${op(b)}} = \\frac{${c * Math.pow(a, m - 1)}}{${a - b}} = ${A}`),
      p: j === 1 ? `Ao multiplicar tudo por ${i(fator(a))}, a outra fração também fica multiplicada por ${i(fator(a))}, que vale 0 em ${i(`z = ${a}`)}. Só sobra o coeficiente procurado.` : ''
    });
    return passoDivZ(q) + passo(2, 'Escrever a forma da decomposição', {
      f: d('\\frac{N(z)}{D(z)} = \\frac{A_1}{z - z_1} + \\frac{A_2}{z - z_2}'), fonte: '06-TZ, p. 16, raízes reais distintas',
      l: `<p>As raízes de ${i('D(z)')} são os valores que zeram cada fator: ${i(`z_1 = ${z1}`)} e ${i(`z_2 = ${z2}`)}.</p>`,
      c: d(`\\frac{${Nt}}{${denom(q)}} = \\frac{A_1}{${menos(z1)}} + \\frac{A_2}{${menos(z2)}}`),
      p: 'Cada raiz aparece uma vez só, então cada uma gera uma fração.'
    }) + coef(3, 1, z1, z2, x.A1) + coef(4, 2, z2, z1, x.A2) + passo(5, 'Devolver o z e usar a tabela', {
      f: d('\\Z[a_1 f + a_2 g] = a_1 F + a_2 G'), fonte: 'tabela_z, parte II, linha 1 (combinação linear)',
      l: tabelaInv([tabInv(z1), tabInv(z2)]),
      c: d(`F(z) = ${soma([[x.A1, `\\frac{z}{${menos(z1)}}`], [x.A2, `\\frac{z}{${menos(z2)}}`]])}`) + cru([[x.A1, z1 === 1 ? '1' : pot(z1)], [x.A2, z2 === 1 ? '1' : pot(z2)]]) + juntaPot([[x.A1, z1], [x.A2, z2]]) + '<p>Arrumando:</p>' + d(`f(k) = ${x.tex}`),
      p: 'Pela combinação linear, cada pedaço é invertido sozinho e os números na frente ficam onde estão.'
    }) + passoConfere(6, q, x) + final(d(`f(k) = ${x.tex},\\quad k \\ge 0`));
  }
  function resDupla(q) {
    const x = dados(q), { c, m, s, b } = q, e = m - 1, Nt = numer(c, e), Dq = menos(s), bs = b - s;
    const dN = e === 0 ? '0' : e === 1 ? String(c) : soma([[c * e, zn(e - 1)]]);
    const pb = c * Math.pow(b, e), dpb = e === 0 ? 0 : c * e * Math.pow(b, e - 1);
    return passoDivZ(q) + passo(2, 'Escrever a forma da decomposição', {
      f: d('\\frac{N(z)}{D(z)} = \\frac{A}{z - z_1} + \\frac{B_0}{(z-b)^2} + \\frac{B_1}{z-b}'), fonte: '06-TZ, p. 16 (raiz simples) e p. 17 (raiz repetida)',
      l: `<p>Raiz simples: ${i(`z_1 = ${s}`)}, do fator ${i(fator(s))}. Raiz repetida: ${i(`b = ${b}`)}, do fator ${i(`${fator(b)}^2`)}.</p>`,
      c: d(`\\frac{${Nt}}{${denom(q)}} = \\frac{A}{${menos(s)}} + \\frac{B_0}{${fator(b)}^2} + \\frac{B_1}{${menos(b)}}`),
      p: 'O fator ao quadrado gera duas frações: uma com o quadrado e outra sem. São 3 raízes contando a repetida, então são 3 coeficientes.'
    }) + passo(3, 'Calcular A, da raiz simples', {
      f: d('A = (z - z_1) \\cdot \\frac{N(z)}{D(z)} \\Big|_{z = z_1}'), fonte: '06-TZ, p. 16',
      l: `<p>${i(`z_1 = ${s}`)}. O fator ${i(fator(s))} cancela e sobra ${i(`${fator(b)}^2`)} embaixo.</p>`,
      c: d(`A = \\frac{${Nt}}{${fator(b)}^2} \\Big|_{z = ${s}} = \\frac{${conta(c, e, s)}}{(${s} ${op(b)})^2} = \\frac{${c * Math.pow(s, e)}}{${Math.pow(s - b, 2)}} = ${x.A}`),
      p: `Multiplicar por ${i(fator(s))} e fazer ${i(`z = ${s}`)} zera as outras duas frações e deixa só o ${i('A')}.`
    }) + passo(4, 'Calcular B₀, da raiz repetida', {
      f: d('B_0 = (z-b)^2 \\cdot \\frac{N(z)}{D(z)} \\Big|_{z = b}'), fonte: '06-TZ, p. 17, com p = 2 e j = 0',
      l: `<p>${i(`b = ${b}`)}. Agora quem cancela é o ${i(`${fator(b)}^2`)} inteiro, e sobra ${i(fator(s))} embaixo.</p>`,
      c: d(`B_0 = \\frac{${Nt}}{${Dq}} \\Big|_{z = ${b}} = \\frac{${conta(c, e, b)}}{${b} ${op(s)}} = \\frac{${pb}}{${bs}} = ${x.B0}`),
      p: `Só cancelando o quadrado inteiro o denominador deixa de zerar em ${i(`z = ${b}`)}. Cuidado com o sinal da subtração de baixo.`
    }) + passo(5, 'Calcular B₁, com a derivada', {
      f: d('B_1 = \\frac{d}{dz}\\left[(z-b)^2 \\cdot \\frac{N(z)}{D(z)}\\right]_{z = b}'), fonte: '06-TZ, p. 17, com p = 2 e j = 1',
      l: `<p>É a derivada da mesma fração do passo 4, ${i(`\\dfrac{${Nt}}{${Dq}}`)}. Regra do quociente, como no exemplo de 06-TZ, p. 24:</p>` + d("\\left(\\frac{p}{q}\\right)' = \\frac{p'\\,q - p\\,q'}{q^2}") +
        `<p>${i(`p = ${Nt}`)}, ${i(`p' = ${dN}`)}, ${i(`q = ${Dq}`)}, ${i("q' = 1")}.</p>`,
      c: d(`B_1 = \\frac{${dN} \\cdot (${Dq}) - ${Nt} \\cdot 1}{(${Dq})^2} \\Big|_{z = ${b}}`) +
        `<p>Agora sim, trocando ${i('z')} por ${i(b)} (e ${i(`${Dq} = ${bs}`)}):</p>` +
        d(`B_1 = \\frac{${par(dpb)} \\cdot ${par(bs)} - ${par(pb)}}{${par(bs)}^2} = \\frac{${dpb * bs || 0} ${op(pb)}}{${bs * bs}} = \\frac{${dpb * bs - pb}}{${bs * bs}} = ${x.B1}`),
      p: `O ${i('B_1')} fica multiplicado por ${i(fator(b))} e sumiria em ${i(`z = ${b}`)}; a derivada tira esse fator da frente dele. Por isso a ordem importa: primeiro derive, depois substitua.`
    }) + passo(6, 'Devolver o z e usar a tabela', {
      f: d('\\Z[a_1 f + a_2 g] = a_1 F + a_2 G'), fonte: 'tabela_z, parte II, linha 1 (combinação linear)',
      l: tabelaInv([tabInv(s), tabInv(b, true), tabInv(b)]),
      c: d(`F(z) = ${soma([[x.A, `\\frac{z}{${menos(s)}}`], [x.B0, `\\frac{z}{${fator(b)}^2}`], [x.B1, `\\frac{z}{${menos(b)}}`]])}`) +
        cru([[x.A, s === 1 ? '1' : pot(s)], [x.B0, b === 1 ? 'k' : `\\frac{1}{${b}}\\,k\\,${pot(b)}`], [x.B1, b === 1 ? '1' : pot(b)]]) +
        (b !== 1 ? `<p>No termo do quadrado, o ${i(x.B0)} encontra o ${i(`\\frac{1}{${b}}`)} da linha 7: ${i(`${x.B0} \\cdot \\frac{1}{${b}} = ${x.B0 / b}`)}.</p>` : '') +
        juntaPot([[x.A, s], [x.B1, b]]) + '<p>Arrumando:</p>' + d(`f(k) = ${x.tex}`),
      p: 'Pela combinação linear, cada pedaço é invertido sozinho. A raiz simples dá uma exponencial, o quadrado dá o termo com k e o B₁ dá a exponencial da raiz repetida' + (b === 1 ? ', que aqui é só uma constante, porque 1 elevado a k é 1.' : '.')
    }) + passoConfere(7, q, x) + final(d(`f(k) = ${x.tex},\\quad k \\ge 0`));
  }
  const resFracoes = q => (q.r ? resDistintas(q) : resDupla(q));

  g.Resolve = { d, i, par, soma, poli, menos, fator, vet, delta, impulsos, conv, vetorDe, serie, mult, regua, baseTex, cte, nfrac,
    ANG, f3, alfaOmega, fracSen, fracCos, quad, zal, dados, Ftex, denom, divisao, pot,
    resImpulsos, resConv, resExpo, resSenz, resFracoes };
})(typeof window !== 'undefined' ? window : globalThis);
