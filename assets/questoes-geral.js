/* Simulado geral: 10 questões, 5 no formato da P1 e 5 no da P2, com outros números. */
(function (g) {
  'use strict';
  const Q = g.Curso.QUESTOES, S = g.Resolve, L = g.LICOES, r = String.raw, final = g.Curso.final;
  const diagrama = o => `<figure><div data-diagrama='${JSON.stringify(o)}'></div></figure>`;

  Q.g1 = {
    licao: L.imp, certa: 'B',
    enunciado: r`<p>Seja um sinal \(u\) definido como</p>\[u(k) = 6\delta(k-3) - 3\delta(k+2) + 9\delta(k-1) + \delta(k) - 8\delta(k+1)\]<p>Uma representação correta para \(u\) seria:</p><p>Obs.: o valor em <strong>negrito</strong> corresponde a \(u(0)\). Os valores não representados correspondem a zero.</p>`,
    alts: { A: r`\(u = (-3, -8, \mathbf{1}, 9, 6)\)`, B: r`\(u = (-3, -8, \mathbf{1}, 9, 0, 6)\)`, C: r`\(u = (-3, -8, 1, \mathbf{9}, 0, 6)\)`, D: r`\(u = (6, 0, 9, \mathbf{1}, -8, -3)\)`, E: r`\(u = (\mathbf{6}, -3, 9, 1, -8)\)` },
    fb: { A: r`Falta o zero de \(k = 2\). Sem ele, o 6 fica em \(k = 2\), e não em \(k = 3\).`, C: r`O 9 acompanha \(\delta(k-1)\), então é \(u(1)\). A origem é o número de \(\delta(k)\).`, D: r`Está de trás para a frente: \(\delta(k+2)\) fica em \(k = -2\), à esquerda.`, E: r`A ordem do vetor é a de \(k\), não a do enunciado.` },
    resolucao: S.resImpulsos([{ c: 6, k0: 3 }, { c: -3, k0: -2 }, { c: 9, k0: 1 }, { c: 1, k0: 0 }, { c: -8, k0: -1 }])
  };
  Q.g2 = {
    licao: L.conv, certa: 'E',
    enunciado: r`<p>Sejam os sinais \(u\) e \(h\) conforme definidos pelos vetores abaixo:</p>\[u = (4, \mathbf{-1}, 6, 0, -3, 8, 5, 10)\]\[h = (5, -2, \mathbf{7}, 1, -6, 3, 12, -9)\]<p>onde os valores em negrito representam a origem (\(k = 0\)) e os valores não representados são considerados nulos. Obtenha o valor correto para \((u * h)(2)\).</p>`,
    alts: { A: r`\((u * h)(2) = 12\)`, B: r`\((u * h)(2) = 2\)`, C: r`\((u * h)(2) = 60\)`, D: r`\((u * h)(2) = -3\)`, E: r`\((u * h)(2) = 70\)` },
    fb: {
      A: r`12 é a soma curta, só de \(n = 0\) até \(n = 2\). Há valores antes da origem nos dois vetores.`, B: r`2 é o valor em \(k = 1\). Alguma régua ficou uma casa fora.`,
      C: r`60 é o que dá quando se conta o primeiro número de cada vetor como \(k = 0\). A origem é o negrito.`, D: r`−3 é o valor em \(k = 3\). Alguma régua ficou uma casa fora.`
    },
    resolucao: S.resConv([4, -1, 6, 0, -3, 8, 5, 10], 1, [5, -2, 7, 1, -6, 3, 12, -9], 2, 2) + final(r`\((u * h)(2) = 70\)`)
  };
  Q.g3 = {
    licao: L.ed1, certa: 'A',
    enunciado: r`<p>Seja um sistema LIT digital com entrada \(u\) e saída \(y\), representado pelo modelo</p>\[y(k+1) = 3y(k) + 4u(k)\]<p>Obtenha a resposta do sistema a uma entrada \(u(k) = 5^k,\; k \ge 0\), com condição inicial \(y(0) = 1\).</p>`,
    alts: { A: r`\(y(k) = 2(5)^k - (3)^k\)`, B: r`\(y(k) = (3)^k + 4k(3)^{k-1}\)`, C: r`\(y(k) = 2(5)^k - 2(3)^k\)`, D: r`\(y(k) = 2(5)^k + (3)^k\)`, E: r`\(y(k) = (3)^k + 4(5)^k\)` },
    fb: { B: r`O \(k\) na frente só aparece quando a base da entrada é igual ao \(a\). Aqui são 5 e 3.`, C: r`Essa é só a \(y_p\). Falta somar \(y_o(k) = 3^k\). Em \(k = 0\) ela dá 0, e \(y(0) = 1\).`, D: r`Ao juntar os termos com \(3^k\): \(1 - 2 = -1\). Em \(k = 0\) esta dá 3, e \(y(0) = 1\).`, E: r`Em \(k = 0\) esta dá 5, e \(y(0) = 1\). O coeficiente de \(5^k\) é \(\frac{4}{5-3}\).` },
    resolucao: S.resED1({ a: 3, b: 4, y0: 1, r: 5 })
  };
  Q.g4 = {
    licao: L.tab, certa: 'D',
    enunciado: r`<p>Obtenha a transformada Z do sinal</p>\[f(k) = (8)^k \cos(k\pi/3)\]<p>Obs.: \(\sin(\pi/3) = 0.866\), \(\cos(\pi/3) = 0.500\). Os valores podem estar aproximados devido a arredondamentos.</p>`,
    alts: {
      A: r`\(F(z) = \dfrac{(6.928)z}{(z - 4.000)^2 + (6.928)^2}\)`, B: r`\(F(z) = \dfrac{z(z - 6.928)}{(z - 6.928)^2 + (4.000)^2}\)`, C: r`\(F(z) = \dfrac{z(z + 4.000)}{(z + 4.000)^2 + (6.928)^2}\)`,
      D: r`\(F(z) = \dfrac{z(z - 4.000)}{(z - 4.000)^2 + (6.928)^2}\)`, E: r`\(F(z) = \dfrac{z}{(z - 4.000)^2 + (6.928)^2}\)`
    },
    fb: { A: r`Esse é o numerador do seno, linha 8. Aqui o sinal tem cosseno, e \(f(0) = 1\).`, B: r`\(\alpha\) e \(\omega\) estão trocados: \(\alpha\) leva o cosseno, \(\omega\) leva o seno.`, C: r`O cosseno de \(\pi/3\) é positivo, então é \(z - \alpha\).`, E: r`Esta daria \(f(0) = 0\), mas \(f(0) = 8^0\cos 0 = 1\).` },
    resolucao: S.resSenz(8, 60, 'cos')
  };
  Q.g5 = {
    licao: L.diag, certa: 'C',
    enunciado: r`<p>Considere um sistema LIT digital com entrada \(u\) e saída \(y\), representado pelo diagrama abaixo.</p>` + diagrama({ tipo: 'delay', a: -3, b0: 4, b1: 5 }) + r`<p>Obtenha um modelo de entrada-saída para esse sistema.</p>`,
    alts: { A: r`\(y(k+1) = -3y(k) + 5u(k) + 4u(k+1)\)`, B: r`\(y(k+1) = 3y(k) + 4u(k) + 5u(k+1)\)`, C: r`\(y(k+1) = -3y(k) + 4u(k) + 5u(k+1)\)`, D: r`\(y(k+1) = -3y(k) + 4u(k+1) + 5u(k+2)\)`, E: r`\(y(k+1) = -3y(k+1) + 4u(k) + 5u(k)\)` },
    fb: { A: r`4 e 5 estão trocados. O 4 sai depois do D, então traz \(u(k)\).`, B: r`O ganho da volta é −3, e o somador soma o que chega. O sinal não muda.`, D: r`Os dois termos de \(u\) estão um instante adiantados. Quem sai do D é \(x(k)\).`, E: r`A volta passa pelo D, então traz \(y(k)\). E o 5 sai antes do D, então traz \(u(k+1)\).` },
    resolucao: S.resDiag({ a: -3, b0: 4, b1: 5 })
  };
  Q.g6 = {
    licao: L.expo, certa: 'C',
    enunciado: r`<p>Sejam os sinais digitais \(g(k) = h(k) = (9)^k\), para \(k \ge 0\), e \(g(k) = h(k) = 0\), para \(k < 0\). Obtenha a convolução \((g * h)(k)\) para \(k \ge 0\).</p>`,
    alts: { A: r`\((g * h)(k) = (k + 1)(18)^k\)`, B: r`\((g * h)(k) = (81)^k\)`, C: r`\((g * h)(k) = (k + 1)(9)^k\)`, D: r`\((g * h)(k) = k(9)^k\)`, E: r`\((g * h)(k) = (9)^k \sin(18k)\)` },
    fb: { A: r`As bases não se somam: \(9^n \cdot 9^{k-n} = 9^k\).`, B: r`Esse é o produto ponto a ponto, \(g(k)h(k)\). Em \(k = 1\) a convolução dá \(9 + 9 = 18\).`, D: r`De 0 até \(k\) há \(k + 1\) termos. Em \(k = 0\) o valor é 1, não 0.`, E: r`Multiplicar potências não gera seno. Em \(k = 0\) o valor é 1, não 0.` },
    resolucao: S.resExpo({ tex: '9', v: 9, den: 1 }, 1, 1)
  };
  Q.g7 = {
    licao: L.yo, certa: 'B',
    enunciado: r`<p>Seja um sistema LIT representado pela equação a diferenças</p>\[y(k+2) + 4.00\,y(k+1) + 4.00\,y(k) = 7.0\,u(k)\]<p>Obtenha a resposta homogênea (\(y_o\)) do sistema com condições iniciais \(y(0) = 1\) e \(y(1) = -8.0\).</p>`,
    alts: { A: r`\(y_o(k) = (1 - 5k)(-2)^k\)`, B: r`\(y_o(k) = (1 + 3k)(-2)^k\)`, C: r`\(y_o(k) = (1 + 3k)(2)^k\)`, D: r`\(y_o(k) = -8k(-2)^{k-1}\)`, E: r`\(y_o(k) = (1 + 7k)(-2)^k\)` },
    fb: { A: r`Em \(k = 1\) esta dá \(-4 \cdot (-2) = 8\), e \(y(1) = -8\). Confira o sinal de \(\frac{y(1)}{r}\).`, C: r`O sinal da raiz está trocado: \(r = -\frac{a_1}{2} = -2\).`, D: r`Este é só o termo de \(y(1)\). Como \(y(0) = 1\), o segundo termo da fórmula também conta.`, E: r`7 é o número da entrada, e ela não entra em \(y_o\). Em \(k = 1\) esta dá \(-16\).` },
    resolucao: S.resYo({ r1: -2, r2: -2, y0: 1, y1: -8, b: 7 })
  };
  Q.g8 = {
    licao: L.rep, certa: 'E',
    enunciado: r`<p>Use a decomposição em frações parciais para obter um sinal cuja transformada Z é dada por</p>\[F(z) = \frac{9z^3}{(z - 1)^2(z + 2)}\]`,
    alts: { A: r`\(f(k) = 4(-2)^k + 3k\)`, B: r`\(f(k) = 4(-2)^k + 5k + 3\)`, C: r`\(f(k) = 4(2)^k + 3k + 5\)`, D: r`\(f(k) = 4(-2)^k + 3k^2 + 5\)`, E: r`\(f(k) = 4(-2)^k + 3k + 5\)` },
    fb: { A: r`Faltou a fração \(\frac{B_1}{z-1}\). Em \(k = 0\) esta dá 4, e \(f(0) = 9\).`, B: r`\(B_0\) e \(B_1\) estão trocados: quem acompanha \(k\) é o \(B_0\), do quadrado. Em \(k = 0\) esta dá 7, e \(f(0) = 9\).`, C: r`O fator é \(z + 2\), então a raiz é \(-2\).`, D: r`Raiz dupla em 1 gera \(k\) (linha 3 da tabela), não \(k^2\).` },
    resolucao: S.resFracoes({ c: 9, m: 3, s: -2, b: 1 })
  };
  Q.g9 = {
    licao: L.serie, certa: 'A',
    enunciado: r`<p>Obtenha a resposta ao impulso (\(h\)) para o sistema LIT em cascata mostrado na figura abaixo.</p>` + diagrama({ tipo: 'serie' }) +
      r`<p>\(h_1(k) = (-2.7)^k\), para \(k \ge 0\), e zero para \(k < 0\).</p><p>\(h_2(k) = (5.4)^k\), para todo \(k\).</p>`,
    alts: { A: r`\(h(k) = 0.67(5.4)^k\) para todo \(k\)`, B: r`\(h(k) = 0.67(-2.7)^k\) para todo \(k\)`, C: r`\(h(k) = 2.00(5.4)^k\) para todo \(k\)`, D: r`\(h(k) = 0.67(5.4)^k\) para \(k \ge 0\) e zero para \(k < 0\)`, E: r`\(h(k) = 1.50(5.4)^k\) para todo \(k\)` },
    fb: { B: r`Fica a base do sinal que vale para todo \(k\), que aqui é o \(h_2\).`, C: r`Confira o sinal: \(q = \frac{-2.7}{5.4} = -0.5\), e \(1 - q = 1.5\).`, D: r`Nenhum passo exige \(k \ge 0\). Como \(h_2\) vale para todo \(k\), o resultado também vale.`, E: r`1.50 é \(1 - q\). Faltou inverter: a soma é \(\frac{1}{1-q}\).` },
    resolucao: S.resSerie({ a: 5.4, b: -2.7, inv: true })
  };
  Q.g10 = {
    licao: L.hed2, certa: 'C',
    enunciado: r`<p>Seja um sistema LIT representado pela equação a diferenças</p>\[y(k+2) - 7.50\,y(k+1) + 9.00\,y(k) = 9.00\,u(k+1)\]<p>Obtenha a resposta ao impulso do sistema (\(h(k),\; k \ge 0\)).</p><p>Obs.: a resposta poderá ser aproximada devido a arredondamentos.</p>`,
    alts: { A: r`\(h(k) = 2(-6)^k - 2(-1.5)^k\)`, B: r`\(h(k) = 2(6)^{k-1} - 2(1.5)^{k-1}\)`, C: r`\(h(k) = 2(6)^k - 2(1.5)^k\)`, D: r`\(h(k) = 9(6)^k - 9(1.5)^k\)`, E: r`\(h(k) = 2(6)^k + 2(1.5)^k\)` },
    fb: { A: r`\(a_1 = -7.5\), então \(-a_1 = 7.5\): as raízes são positivas.`, B: r`Esse é o expoente da entrada \(u(k)\). Aqui a entrada é \(u(k+1)\), e o expoente \(k-1\) vira \(k\).`, D: r`Falta dividir por \(r_1 - r_2 = 4.5\). Em \(k = 1\) esta dá 40.5, e \(h(1) = 9\).`, E: r`Em \(k = 0\) esta dá 4, e \(h(0) = 0\). Entre as duas exponenciais há um sinal de menos.` },
    resolucao: S.resHED2({ r1: 6, r2: 1.5, b: 9, adv: 1 })
  };
})(window);
