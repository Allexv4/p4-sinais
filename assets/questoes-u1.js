/* Questões da unidade 1: prova (p1q1 a p1q5) e simulado (u1s1 a u1s5).
   fb = por que cada alternativa errada está errada. */
(function (g) {
  'use strict';
  const Q = g.Curso.QUESTOES, S = g.Resolve, r = String.raw;
  const final = g.Curso.final;
  const L = g.LICOES = Object.assign(g.LICOES || {}, {
    imp: ['lessons/0001-impulso-e-convolucao.html', 'lição 1, impulso, vetor e convolução'], conv: ['lessons/0001-impulso-e-convolucao.html#convolucao', 'lição 1, convolução em um ponto'],
    expo: ['lessons/0002-convolucao-de-exponenciais.html', 'lição 2, convolução de exponenciais'], tab: ['lessons/0003-transformada-z-pela-tabela.html', 'lição 3, transformada Z pela tabela'],
    rep: ['lessons/0004-z-inversa-fracoes-parciais.html', 'lição 4, Z inversa por frações parciais']
  });
  const cuidado = h => `<div class="cuidado"><p>${h}</p></div>`;

  /* ================= PROVA ================= */
  Q.p1q1 = {
    titulo: 'Questão 1 da prova', licao: L.expo, certa: 'C',
    enunciado: r`<p>Sejam os sinais digitais \(g(k) = h(k) = (4)^k\), para \(k \ge 0\), e \(g(k) = h(k) = 0\), para \(k < 0\). Obtenha a convolução \((g * h)(k)\) para \(k \ge 0\).</p>`,
    alts: { A: r`\((g * h)(k) = k(8)^k\)`, B: r`\((g * h)(k) = k(4)^k\)`, C: r`\((g * h)(k) = (k + 1)(4)^k\)`, D: r`\((g * h)(k) = (k + 1)(8)^k\)`, E: r`\((g * h)(k) = (4)^k \sin(22k)\)` },
    dicas: [r`Os dois sinais são zero antes da origem. Qual versão da soma da convolução vale nesse caso? De onde até onde vai o \(n\)?`, r`Quanto dá \(4^n \cdot 4^{k-n}\)? O resultado ainda depende de \(n\)?`, r`Quantos números inteiros há de \(0\) até \(k\), contando os dois extremos?`],
    fb: {
      A: r`Em \(4^n \cdot 4^{k-n}\) somam-se os expoentes, e a base continua 4. Além disso, teste \(k = 0\): esta expressão dá 0, mas \((g*h)(0) = g(0)h(0) = 1\).`,
      B: r`A base está certa. Teste \(k = 0\): esta expressão dá 0, mas \((g*h)(0) = g(0)h(0) = 1\). Conte de novo quantos termos a soma tem.`,
      D: r`A contagem dos termos está certa, mas as bases não se somam: em \(4^n \cdot 4^{k-n}\) somam-se os expoentes.`,
      E: r`Nenhum seno aparece ao multiplicar potências de 4. Teste \(k = 0\): \(\sin 0 = 0\), mas \((g*h)(0) = g(0)h(0) = 1\).`
    },
    resolucao: r`<p>Pede a convolução de duas exponenciais iguais, as duas nulas antes da origem. É o caso \(a = b\) de 04-conv_d, p. 11 e 12, aqui com \(a = 4\).</p>` + S.resExpo({ tex: '4', v: 4, den: 1 }, 1, 1) +
      r`<p><strong>Alternativa C.</strong></p><div class="conferir"><p><strong>Na prova, sem fazer a soma:</strong> o passo 4 sozinho já elimina quatro alternativas. Em \(k = 0\) o valor tem de ser 1, o que derruba A, B e E. Em \(k = 1\) tem de ser 8, e a D dá \(2 \cdot 8 = 16\).</p></div>`
  };

  Q.p1q2 = {
    titulo: 'Questão 2 da prova', licao: L.conv, certa: 'D',
    enunciado: r`<p>Sejam os sinais \(u\) e \(h\) conforme definidos pelos vetores abaixo:</p>\[u = (\mathbf{0}, 0, 1, -4, 9, 10, 35, -6, 4, 7)\]\[h = (-3, 7, -3, \mathbf{4}, 9, 17, 13, 25, -7, -20)\]<p>onde os valores em negrito representam a origem (\(k = 0\)) e os valores não representados são considerados nulos. Obtenha o valor correto para \((u * h)(1)\).</p>`,
    alts: { A: r`\((u * h)(1) = 19\)`, B: r`\((u * h)(1) = -3\)`, C: r`\((u * h)(1) = 49\)`, D: r`\((u * h)(1) = -58\)`, E: r`\((u * h)(1) = 0\)` },
    dicas: [r`Escreva o índice embaixo de cada número. O primeiro número de \(h\) não é \(h(0)\): qual é o índice dele?`, r`Na soma \(\sum u(n)h(1-n)\), para cada \(n\) de \(u\) calcule \(1 - n\) e veja se esse índice existe em \(h\).`, r`O maior \(n\) que conta é o que leva ao primeiro número de \(h\). Para qual \(n\) vale \(1 - n = -3\)?`],
    fb: {
      A: r`19 é o valor em \(k = 0\). Confira a régua de \(h\): a origem é o número em negrito, e você ficou uma casa fora.`,
      B: r`−3 é só o primeiro produto que não dá zero. Continue: ainda há valores de \(h\) com índice negativo para usar.`,
      C: r`49 é o valor em \(k = 2\). Confira a régua de \(h\): a origem é o número em negrito, e você ficou uma casa fora.`,
      E: r`0 é o que dá a soma curta, só com \(n = 0\) e \(n = 1\). Ela só vale quando os dois sinais são nulos antes da origem. Olhe o que vem antes do negrito em \(h\).`
    },
    resolucao: r`<p>Pede o valor da convolução em um ponto só, \(k = 1\). Não é preciso calcular o vetor inteiro.</p>` + S.resConv([0, 0, 1, -4, 9, 10, 35, -6, 4, 7], 0, [-3, 7, -3, 4, 9, 17, 13, 25, -7, -20], 3, 1) + final(r`\((u * h)(1) = -58\). Alternativa D.`) +
      cuidado(r`<strong>O que aconteceu na sua prova.</strong> Você marcou E, 0. Esse é o resultado de parar em \(n = k\): \(u(0)h(1) + u(1)h(0) = 0 \cdot 9 + 0 \cdot 4 = 0\). A soma de \(n = 0\) até \(k\) só serve quando não há nada antes do negrito, e \(h\) tem três valores lá. Antes de escolher a fórmula, olhe o que vem à esquerda dos dois negritos.`)
  };

  Q.p1q3 = {
    titulo: 'Questão 3 da prova', licao: L.rep, certa: 'A',
    enunciado: r`<p>Use a decomposição em frações parciais para obter um sinal cuja transformada Z é dada por</p>\[F(z) = \frac{z^3}{(z - 1)^2(z - 2)}\]`,
    alts: { A: r`\(f(k) = 2^{k+2} - k - 3\)`, B: r`\(f(k) = 2^k + 3k^2\)`, C: r`\(f(k) = 2^k - k^2 - 3k\)`, D: r`\(f(k) = 2^{k+2} + k\)`, E: r`\(f(k) = 2^{k+2} - k^2 - 3\)` },
    dicas: [r`Comece dividindo por \(z\). Quantas frações saem de \((z-1)^2\)? E de \((z-2)\)?`, r`A decomposição é \(\frac{A}{z-2} + \frac{B_0}{(z-1)^2} + \frac{B_1}{z-1}\). Para \(B_0\), cancele \((z-1)^2\) e faça \(z = 1\). Atenção ao sinal de \(1 - 2\).`, r`\(B_1\) é a derivada de \(\frac{z^2}{z-2}\) em \(z = 1\). Regra do quociente: \(\frac{p'q - pq'}{q^2}\).`],
    fb: {
      B: r`Confira com a divisão: \(F(z) = 1 + 4z^{-1} + \cdots\), então \(f(1) = 4\). Esta alternativa dá \(2 + 3 = 5\). E raiz dupla gera um termo com \(k\), não com \(k^2\).`,
      C: r`Confira com a divisão: \(F(z) = 1 + 4z^{-1} + \cdots\), então \(f(1) = 4\). Esta alternativa dá \(2 - 1 - 3 = -2\).`,
      D: r`A parte \(2^{k+2}\) está certa. Agora teste \(k = 0\): dá 4, mas a divisão dá \(f(0) = 1\). Confira o sinal de \(B_0\) e veja se você calculou o \(B_1\).`,
      E: r`Quase. Raiz dupla gera \(\frac{z}{(z-1)^2}\), que pela linha 3 da tabela é \(k\), não \(k^2\). Em \(k = 2\) esta dá 9, e a divisão dá 11.`
    },
    resolucao: r`<p>Pede o caminho de volta, de \(F(z)\) para \(f(k)\). No denominador há uma raiz simples, 2, e uma raiz repetida duas vezes, 1. É o caso 2 das frações parciais.</p>` + S.resFracoes({ c: 1, m: 3, s: 2, b: 1 }) + r`<p><strong>Alternativa A.</strong></p>` +
      cuidado(r`<strong>O que aconteceu na sua prova.</strong> Você marcou D, \(2^{k+2} + k\). O \(A = 4\) estava certo. Faltaram duas coisas: o sinal de \(B_0\), que é \(\frac{1}{1-2} = -1\) e dá \(-k\); e a fração \(\frac{B_1}{z-1}\), que dá o \(-3\). O teste de \(k = 0\) pega esse erro em segundos: a D dá 4, e \(f(0)\) tem de ser 1.`)
  };

  Q.p1q4 = {
    titulo: 'Questão 4 da prova', licao: L.tab, certa: 'D',
    enunciado: r`<p>Obtenha a transformada Z do sinal</p>\[f(k) = (4)^k \sin(k\pi/6)\]<p>Obs.: \(\sin(\pi/6) = 0.500\), \(\cos(\pi/6) = 0.866\). Os valores podem estar aproximados devido a arredondamentos.</p>`,
    alts: {
      A: r`\(F(z) = \dfrac{z(z + 3.464)}{(z - 3.464)^2 + (2.000)^2}\)`, B: r`\(F(z) = \dfrac{z}{(z - 3.464)^2 + (2.000)^2}\)`, C: r`\(F(z) = \dfrac{z(z - 3.464)}{(z + 3.464)^2 + (2.000)^2}\)`,
      D: r`\(F(z) = \dfrac{(2.000)z}{(z - 3.464)^2 + (2.000)^2}\)`, E: r`\(F(z) = \dfrac{z(z - 3.464)}{(z - 3.464)^2 + (2.000)^2}\)`
    },
    dicas: [r`Qual linha da tabela tem \(a^k\) vezes seno?`, r`Quem leva o cosseno, \(\alpha\) ou \(\omega\)? E quanto é \(4 \cdot 0.866\)?`, r`Quanto vale \(f(0) = 4^0 \sin 0\)? Se \(f(0) = 0\), pode haver \(z^2\) no numerador?`],
    fb: {
      A: r`Um numerador com \(z^2\) daria \(f(0) = 1\), mas \(f(0) = 4^0 \sin 0 = 0\). Nenhuma linha da tabela tem \(z(z + \alpha)\).`,
      B: r`O denominador está certo. Falta um número no numerador: esta fração daria \(f(1) = 1\), mas \(f(1) = 4\sin(\pi/6) = 2\).`,
      C: r`O cosseno de \(\pi/6\) é positivo, então no denominador é \(z - \alpha\). E este numerador é o da linha 9, a do cosseno.`,
      E: r`Esta é a linha 9, a transformada de \(4^k\cos(k\pi/6)\). Aqui o sinal tem seno.`
    },
    resolucao: r`<p>Pede a transformada de uma exponencial vezes um seno. Esse par está pronto na tabela: o trabalho é calcular \(\alpha\) e \(\omega\) e escolher o numerador certo.</p>` + S.resSenz(4, 30, 'sen') + r`<p><strong>Alternativa D.</strong> A alternativa E é a mesma conta com cosseno no lugar do seno.</p>`
  };

  Q.p1q5 = {
    titulo: 'Questão 5 da prova', licao: L.imp, certa: 'E',
    enunciado: r`<p>Seja um sinal \(u\) definido como</p>\[u(k) = 4\delta(k-2) + 7\delta(k-1) - 7\delta(k-3) - 5\delta(k) + 2\delta(k+2) - 4\delta(k+1)\]<p>Uma representação correta para \(u\) seria:</p><p>Obs.: o valor em <strong>negrito</strong> corresponde a \(u(0)\). Os valores não representados correspondem a zero.</p>`,
    alts: { A: r`\(u = (\mathbf{2}, -4, -5, 7, 4, -7)\)`, B: r`\(u = (2, -4, \mathbf{-5}, 7, 4)\)`, C: r`\(u = (2, -4, \mathbf{0}, 7, 4, -7)\)`, D: r`\(u = (5, -4, -5, \mathbf{7}, 4, -7)\)`, E: r`\(u = (2, -4, \mathbf{-5}, 7, 4, -7)\)` },
    dicas: [r`Para cada termo, pergunte: qual \(k\) zera o parêntese? Comece por \(\delta(k+2)\).`, r`Qual número acompanha \(\delta(k)\), sem nada somado nem subtraído? É ele que fica em negrito.`],
    fb: {
      A: r`Negrito no 2 quer dizer \(u(0) = 2\). Mas o 2 acompanha \(\delta(k+2)\), que fica em \(k = -2\).`,
      B: r`A origem está certa, mas falta um valor. Confira se todos os seis impulsos do enunciado estão no vetor.`,
      C: r`Negrito no 0 quer dizer \(u(0) = 0\). Mas existe um termo \(\delta(k)\) no enunciado: qual é o número dele?`,
      D: r`Negrito no 7 quer dizer \(u(0) = 7\). Mas o 7 acompanha \(\delta(k-1)\), que fica em \(k = 1\). E não há nenhum \(+5\) no enunciado.`
    },
    resolucao: r`<p>Pede para trocar a soma de impulsos por um vetor. Cada termo diz um valor e um instante; falta ordenar e marcar a origem.</p>` + S.resImpulsos([{ c: 4, k0: 2 }, { c: 7, k0: 1 }, { c: -7, k0: 3 }, { c: -5, k0: 0 }, { c: 2, k0: -2 }, { c: -4, k0: -1 }]) + final('Alternativa E.') +
      cuidado(r`<strong>O que aconteceu na sua prova.</strong> Você marcou D, que tem a origem no 7. O 7 vem de \(7\delta(k-1)\), e \(k - 1 = 0\) dá \(k = 1\): é \(u(1)\), não \(u(0)\). A D também começa com 5, e o valor em \(k = -2\) é 2. Para não cair nisso, ache primeiro o número de \(\delta(k)\) e elimine toda alternativa em que o negrito não está nele. Aqui sobrariam só B e E.`)
  };

  /* ================= SIMULADO ================= */
  Q.u1s1 = {
    licao: L.expo, certa: 'D',
    enunciado: r`<p>Sejam os sinais digitais \(g(k) = h(k) = (7)^k\), para \(k \ge 0\), e \(g(k) = h(k) = 0\), para \(k < 0\). Obtenha a convolução \((g * h)(k)\) para \(k \ge 0\).</p>`,
    alts: { A: r`\((g * h)(k) = (k + 1)(14)^k\)`, B: r`\((g * h)(k) = k(7)^k\)`, C: r`\((g * h)(k) = (7)^k \sin(14k)\)`, D: r`\((g * h)(k) = (k + 1)(7)^k\)`, E: r`\((g * h)(k) = k(14)^k\)` },
    fb: { A: r`As bases não se somam: \(7^n \cdot 7^{k-n} = 7^k\).`, B: r`De 0 até \(k\) há \(k + 1\) termos. Em \(k = 0\) o valor é 1, não 0.`, C: r`Multiplicar potências não gera seno. Em \(k = 0\) o valor é 1, não 0.`, E: r`Dois erros: as bases não se somam, e de 0 até \(k\) há \(k + 1\) termos.` },
    resolucao: S.resExpo({ tex: '7', v: 7, den: 1 }, 1, 1)
  };
  Q.u1s2 = {
    licao: L.conv, certa: 'B',
    enunciado: r`<p>Sejam os sinais \(u\) e \(h\) conforme definidos pelos vetores abaixo:</p>\[u = (2, -5, \mathbf{3}, 0, 7, -1, 4, 12, -9)\]\[h = (6, -2, \mathbf{1}, 8, -4, 5, 11, -15, 20)\]<p>onde os valores em negrito representam a origem (\(k = 0\)) e os valores não representados são considerados nulos. Obtenha o valor correto para \((u * h)(1)\).</p>`,
    alts: { A: r`\((u * h)(1) = 24\)`, B: r`\((u * h)(1) = 34\)`, C: r`\((u * h)(1) = -34\)`, D: r`\((u * h)(1) = -3\)`, E: r`\((u * h)(1) = 54\)` },
    fb: {
      A: r`24 é a soma curta, só de \(n = 0\) até \(n = 1\). Há valores antes da origem nos dois vetores.`, C: r`−34 é o que dá quando se conta o primeiro número de cada vetor como \(k = 0\). A origem é o negrito.`,
      D: r`−3 é o valor em \(k = 0\). Alguma régua ficou uma casa fora.`, E: r`54 para antes do fim: faltaram os produtos com \(n = 2\) e \(n = 3\), que usam \(h(-1)\) e \(h(-2)\).`
    },
    resolucao: S.resConv([2, -5, 3, 0, 7, -1, 4, 12, -9], 2, [6, -2, 1, 8, -4, 5, 11, -15, 20], 2, 1) + final(r`\((u * h)(1) = 34\)`)
  };
  Q.u1s3 = {
    licao: L.rep, certa: 'C',
    enunciado: r`<p>Use a decomposição em frações parciais para obter um sinal cuja transformada Z é dada por</p>\[F(z) = \frac{4z^3}{(z - 1)^2(z + 1)}\]`,
    alts: { A: r`\(f(k) = (-1)^k + 2k^2 + 3\)`, B: r`\(f(k) = (-1)^k + 2k\)`, C: r`\(f(k) = (-1)^k + 2k + 3\)`, D: r`\(f(k) = (-1)^k - 2k + 3\)`, E: r`\(f(k) = (-1)^k + 3k + 2\)` },
    fb: {
      A: r`Raiz dupla em 1 gera \(k\) (linha 3 da tabela), não \(k^2\).`, B: r`Faltou a fração \(\frac{B_1}{z - 1}\). Em \(k = 0\) esta dá 1, e \(f(0) = 4\).`,
      D: r`O sinal de \(B_0\) está trocado. Em \(k = 1\) esta dá 0, e \(f(1) = 4\).`, E: r`\(B_0\) e \(B_1\) estão trocados: quem acompanha \(k\) é o \(B_0\), do quadrado. Em \(k = 0\) esta dá 3, e \(f(0) = 4\).`
    },
    resolucao: S.resFracoes({ c: 4, m: 3, s: -1, b: 1 })
  };
  Q.u1s4 = {
    licao: L.tab, certa: 'E',
    enunciado: r`<p>Obtenha a transformada Z do sinal</p>\[f(k) = (6)^k \sin(k\pi/3)\]<p>Obs.: \(\sin(\pi/3) = 0.866\), \(\cos(\pi/3) = 0.500\). Os valores podem estar aproximados devido a arredondamentos.</p>`,
    alts: {
      A: r`\(F(z) = \dfrac{z}{(z - 3.000)^2 + (5.196)^2}\)`, B: r`\(F(z) = \dfrac{(3.000)z}{(z - 5.196)^2 + (3.000)^2}\)`, C: r`\(F(z) = \dfrac{z(z - 3.000)}{(z - 3.000)^2 + (5.196)^2}\)`,
      D: r`\(F(z) = \dfrac{z(z + 3.000)}{(z - 3.000)^2 + (5.196)^2}\)`, E: r`\(F(z) = \dfrac{(5.196)z}{(z - 3.000)^2 + (5.196)^2}\)`
    },
    fb: { A: r`Falta o \(\omega\) no numerador.`, B: r`\(\alpha\) e \(\omega\) estão trocados: \(\alpha\) leva o cosseno, \(\omega\) leva o seno.`, C: r`Esse é o numerador da linha 9, a do cosseno.`, D: r`Nenhuma linha da tabela tem \(z(z + \alpha)\) em cima com \(z - \alpha\) embaixo.` },
    resolucao: S.resSenz(6, 60, 'sen')
  };
  Q.u1s5 = {
    licao: L.imp, certa: 'A',
    enunciado: r`<p>Seja um sinal \(u\) definido como</p>\[u(k) = 3\delta(k+1) - 6\delta(k-1) + 8\delta(k+3) + 2\delta(k) + 9\delta(k-4) - \delta(k-2) - 5\delta(k+2)\]<p>Uma representação correta para \(u\) seria:</p><p>Obs.: o valor em <strong>negrito</strong> corresponde a \(u(0)\). Os valores não representados correspondem a zero.</p>`,
    alts: { A: r`\(u = (8, -5, 3, \mathbf{2}, -6, -1, 0, 9)\)`, B: r`\(u = (8, -5, 3, \mathbf{2}, -6, -1, 9)\)`, C: r`\(u = (8, -5, 3, 2, \mathbf{-6}, -1, 0, 9)\)`, D: r`\(u = (\mathbf{8}, -5, 3, 2, -6, -1, 0, 9)\)`, E: r`\(u = (9, 0, -1, -6, \mathbf{2}, 3, -5, 8)\)` },
    fb: {
      B: r`Falta o zero de \(k = 3\). Sem ele, o 9 fica em \(k = 3\), e não em \(k = 4\).`, C: r`O −6 acompanha \(\delta(k-1)\), então é \(u(1)\). A origem é o número de \(\delta(k)\).`,
      D: r`O primeiro número não é a origem. O 8 acompanha \(\delta(k+3)\), então é \(u(-3)\).`, E: r`Está de trás para a frente: \(\delta(k+3)\) fica em \(k = -3\), à esquerda.`
    },
    resolucao: S.resImpulsos([{ c: 3, k0: -1 }, { c: -6, k0: 1 }, { c: 8, k0: -3 }, { c: 2, k0: 0 }, { c: 9, k0: 4 }, { c: -1, k0: 2 }, { c: -5, k0: -2 }])
  };
})(window);
