/* Questões da unidade 2: prova (p2q1 a p2q5) e simulado (u2s1 a u2s5). */
(function (g) {
  'use strict';
  const Q = g.Curso.QUESTOES, S = g.Resolve, r = String.raw, final = g.Curso.final;
  const L = g.LICOES = Object.assign(g.LICOES || {}, {
    serie: ['lessons/0005-sistemas-lit-em-serie.html', 'lição 5, sistemas LIT em série'], rec: ['lessons/0006-equacoes-a-diferencas.html', 'lição 6, equações a diferenças'],
    diag: ['lessons/0007-diagrama-de-blocos.html', 'lição 7, do diagrama para a equação'], ed1: ['lessons/0008-ed1-resposta-completa.html', 'lição 8, resposta completa da ED1'],
    hed2: ['lessons/0009-ed2-resposta-ao-impulso.html', 'lição 9, resposta ao impulso da ED2'], yo: ['lessons/0010-ed2-resposta-homogenea.html', 'lição 10, resposta homogênea da ED2']
  });
  const cuidado = h => `<div class="cuidado"><p>${h}</p></div>`, conferir = h => `<div class="conferir"><p>${h}</p></div>`;
  const diagrama = o => `<figure><div data-diagrama='${JSON.stringify(o)}'></div></figure>`;

  /* ================= PROVA ================= */
  Q.p2q1 = {
    titulo: 'Questão 1 da prova', licao: L.serie, certa: 'E',
    enunciado: r`<p>Obtenha a resposta ao impulso (\(h\)) para o sistema LIT em cascata mostrado na figura abaixo.</p>` + diagrama({ tipo: 'serie' }) +
      r`<p>\(h_1(k) = (7.6)^k\), para todo \(k\).</p><p>\(h_2(k) = (1.9)^k\), para \(k \ge 0\), e zero para \(k < 0\).</p>`,
    alts: {
      A: r`\(h(k) = 2.86(1.9)^k\) para \(k < 0\) e zero para \(k \ge 0\)`, B: r`\(h(k) = 2.86(7.6)^k\) para \(k \ge 0\) e zero para \(k < 0\)`, C: r`\(h(k) = 1.33(1.9)^k\) para todo \(k\)`,
      D: r`\(h(k) = 1.33(7.6)^k\) para \(k \ge 0\) e zero para \(k < 0\)`, E: r`\(h(k) = 1.33(7.6)^k\) para todo \(k\)`
    },
    dicas: [r`Cascata é o mesmo que série. Qual operação junta \(h_1\) e \(h_2\) em um \(h\) só?`, r`Só um dos dois sinais é nulo para \(k < 0\). Deixe esse com o contador \(n\). De onde até onde vai a soma?`, r`Tire \((7.6)^k\) da soma. Sobra uma série geométrica infinita: qual é a razão?`],
    fb: {
      A: r`Calcule \(h(0)\): é a soma \(1 + 0.25 + 0.0625 + \cdots\), que não é zero. Então a resposta não pode ser zero em \(k \ge 0\).`,
      B: r`A base está certa. O número da frente é \(\frac{1}{1-q}\), com \(q = \frac{1.9}{7.6}\). E veja se algum passo exigiu \(k \ge 0\).`,
      C: r`O número e os instantes estão certos. Quem saiu da soma, \((7.6)^k\) ou \((1.9)^k\)?`,
      D: r`O número e a base estão certos. Agora calcule \(h(-1)\) pela soma, com \(n\) de 0 a ∞: dá zero?`
    },
    resolucao: r`<p>Cascata é outro nome para série. A questão pede o \(h\) de um sistema único que faça o mesmo que os dois.</p>` + S.resSerie({ a: 7.6, b: 1.9 }) + '<p><strong>Alternativa E.</strong></p>' +
      conferir(r`<strong>A diferença entre D e E é só o domínio.</strong> \(h_1\) existe para todo \(k\), então o conjunto também responde em \(k\) negativo. Se os dois fossem nulos para \(k < 0\), a conta seria outra: a soma pararia em \(n = k\) e apareceriam as duas bases, como na lição 2.`)
  };

  Q.p2q2 = {
    titulo: 'Questão 2 da prova', licao: L.hed2, certa: 'A',
    enunciado: r`<p>Seja um sistema LIT representado pela equação a diferenças</p>\[y(k+2) + 17.10\,y(k+1) + 36.50\,y(k) = 12.10\,u(k+1)\]<p>Obtenha a resposta ao impulso do sistema (\(h(k),\; k \ge 0\)).</p><p>Obs.: a resposta poderá ser aproximada devido a arredondamentos.</p>`,
    alts: { A: r`\(h(k) = (-2.5)^k - (-14.6)^k\)`, B: r`\(h(k) = (2.5)^k + (14.6)^k\)`, C: r`\(h(k) = (2.5)^k \sin(14.6(k))\)`, D: r`\(h(k) = (2.5)^k + (-14.6)^k\)`, E: r`\(h(k) = (14.6)(k)(2.5)^{k-1}\)` },
    dicas: [r`Monte a equação característica \(x^2 + a_1x + a_0 = 0\). Com \(a_1\) e \(a_0\) positivos, qual é o sinal das raízes?`, r`Duas raízes reais diferentes: qual das três fórmulas de \(h\) serve?`, r`A entrada é \(b\,u(k+1)\). O que acontece com o expoente \(k-1\)? Quanto dá \(\frac{b}{r_1-r_2}\)?`],
    fb: {
      B: r`Em \(k = 0\) esta dá 2, mas o sistema parado dá \(h(0) = 0\): em \(k = -2\) a entrada \(\delta(-1)\) ainda é zero. E a soma das raízes tem de ser \(-17.10\).`,
      C: r`Seno só aparece com raízes complexas, quando \(\Delta < 0\). Aqui \(\Delta = 17.1^2 - 4 \cdot 36.5 > 0\).`,
      D: r`Em \(k = 0\) esta dá 2, e \(h(0)\) tem de ser 0. Confira também a soma das raízes, que é \(-17.10\).`,
      E: r`O termo com \(k\) na frente só aparece com raízes iguais, quando \(\Delta = 0\). Aqui \(\Delta = 17.1^2 - 4 \cdot 36.5 > 0\).`
    },
    resolucao: r`<p>Pede a saída quando a entrada é um impulso e o sistema estava parado. É uma ED2, então o caminho é: raízes, fórmula de \(h\), ajuste da entrada.</p>` + S.resHED2({ r1: -2.5, r2: -14.6, b: 12.1, adv: 1 }) + '<p><strong>Alternativa A.</strong></p>' +
      conferir(r`<strong>Na prova, em vinte segundos.</strong> Pela equação, \(h(0) = 0\) e \(h(1) = 12.10\). Só A, C e E dão zero em \(k = 0\). Em \(k = 1\), a A dá \(-2.5 + 14.6 = 12.1\), a C dá \(2.5\sin(14.6) \approx 2.24\) e a E dá \(14.6\).`)
  };

  Q.p2q3 = {
    titulo: 'Questão 3 da prova', licao: L.diag, certa: 'B',
    enunciado: r`<p>Considere um sistema LIT digital com entrada \(u\) e saída \(y\), representado pelo diagrama abaixo.</p>` + diagrama({ tipo: 'delay', a: 'a', b0: 'b0', b1: 'b1' }) + r`<p>Obtenha um modelo de entrada-saída para esse sistema.</p>`,
    alts: {
      A: r`\(y(k+1) = a\,y(k) + b_0\,u(k+1) + b_1\,u(k+1)\)`, B: r`\(y(k+1) = a\,y(k) + b_0\,u(k) + b_1\,u(k+1)\)`, C: r`\(y(k+1) = a\,y(k+1) + b_0\,u(k) + b_1\,u(k)\)`,
      D: r`\(y(k+1) = a\,y(k) + b_0\,u(k+1) + b_1\,u(k+2)\)`, E: r`\(y(k+1) = a\,y(k) + b_1\,u(k) + b_0\,u(k+1)\)`
    },
    dicas: [r`Chame de \(x(k)\) o fio que <strong>sai</strong> do D. Qual é o nome do fio que entra nele?`, r`Escreva duas equações: uma para o somador da entrada, \(x(k+1) = \ldots\), e outra para o somador da saída, \(y(k) = \ldots\)`, r`Escreva \(y(k+1)\), troque cada \(x\) pela equação do somador da entrada e procure o \(y(k)\) escondido.`],
    fb: {
      A: r`Os dois ganhos saem de lados diferentes do D, então não podem trazer \(u\) no mesmo instante. De que lado sai o \(b_0\)?`,
      C: r`O \(a\,y(k+1)\) está dos dois lados com o mesmo instante. A volta passa pelo D, então traz o valor anterior, \(y(k)\).`,
      D: r`Esta usa \(u(k+2)\) para calcular \(y(k+1)\): o sistema teria de adivinhar a entrada seguinte. Um delay só atrasa. Confira qual fio você chamou de \(x(k)\).`,
      E: r`\(b_0\) e \(b_1\) estão trocados. O que sai antes do D ainda não foi atrasado: qual dos dois é?`
    },
    resolucao: r`<p>Pede uma equação só com \(y\) e \(u\). O desenho tem um delay, então a equação é de primeira ordem. O plano é dar nome aos fios do D, escrever uma equação para cada somador e eliminar o nome que inventamos.</p>` + S.resDiag({ a: 'a', b0: 'b_0', b1: 'b_1' }) + '<p><strong>Alternativa B.</strong></p>' +
      r`<p>As apostilas mostram os dois casos separados: ganho depois do D, com \(b\,u(k)\), e saída antes do D, com \(u(k+1)\) <span class="fonte">12-eds1, p. 7 a 9</span>. Como o sistema é linear, o desenho com os dois ganhos dá a soma: \(y(k) = b_0\,x(k) + b_1\,x(k+1)\).</p>` +
      cuidado(r`<strong>O que aconteceu na sua prova.</strong> Você marcou D, que tem \(u(k+1)\) e \(u(k+2)\): a forma está certa, mas os dois termos de \(u\) estão um instante adiantados. É o que sai quando se chama a saída do D de \(x(k+1)\) e a entrada de \(x(k+2)\). O nome \(x(k)\) é de quem <strong>sai</strong>. E há um teste rápido: num desenho feito com delays, \(u\) nunca aparece mais adiantado que \(y\). Isso elimina a D sem fazer conta.`)
  };

  Q.p2q4 = {
    titulo: 'Questão 4 da prova', licao: L.ed1, certa: 'B',
    enunciado: r`<p>Seja um sistema LIT digital com entrada \(u\) e saída \(y\), representado pelo modelo</p>\[y(k+1) = 6y(k) + 7u(k)\]<p>Obtenha a resposta do sistema a uma entrada \(u(k) = 6^k,\; k \ge 0\), com condição inicial \(y(0) = 7\).</p><p>Dica: use Transformada Z para obter \(y_p\).</p><p><small>Aviso do curso: nesta questão a alternativa certa foi impressa com um expoente errado, então nenhuma dá exatamente o valor da conta. Resolva e marque a que tem a mesma forma da sua resposta.</small></p>`,
    alts: { A: r`\(y(k) = 0.040(6)^k - 0.200k\)`, B: r`\(y(k) = 7(6)^k + 7k(6)^k\)`, C: r`\(y(k) = 0.093(6)^k - 0.170k - 0.093\)`, D: r`\(y(k) = 0.462(6)^k - 0.200k - 0.462\)`, E: r`\(y(k) = 0.200k - 0.040\)` },
    dicas: [r`Separe em \(y = y_o + y_p\). Quanto é \(y_o(k) = a^k\,y(0)\)?`, r`\(Y_p(z) = U(z)H(z)\). Qual é a base de \(u\)? E qual é o \(a\) do sistema?`, r`\(\frac{z}{(z-6)^2}\) é a linha 7 da tabela, dividida por 6. E teste \(k = 0\) em cada alternativa.`],
    fb: {
      A: r`Ponha \(k = 0\): dá 0.040, e o enunciado diz \(y(0) = 7\).`, C: r`Ponha \(k = 0\): dá \(0.093 - 0.093 = 0\), e o enunciado diz \(y(0) = 7\).`,
      D: r`Ponha \(k = 0\): dá \(0.462 - 0.462 = 0\), e o enunciado diz \(y(0) = 7\).`, E: r`Ponha \(k = 0\): dá \(-0.040\), e o enunciado diz \(y(0) = 7\). Falta também a exponencial de \(y_o\).`
    },
    resolucao: r`<p>Pede a saída completa, com condição inicial e com entrada. O ponto que decide a questão: a base da entrada, 6, é igual ao \(a\) do sistema.</p>` + S.resED1({ a: 6, b: 7, y0: 7, r: 6 }) +
      cuidado(r`<strong>O gabarito tem um erro de impressão.</strong> A conta certa dá \(y(k) = 7 \cdot 6^k + 7k \cdot 6^{k-1}\). A alternativa B traz \(7k \cdot 6^k\), com expoente \(k\) no lugar de \(k-1\). Pela equação do enunciado, \(y(1) = 6 \cdot 7 + 7 \cdot 1 = 49\); a fórmula certa dá \(42 + 7 = 49\), e a B dá \(42 + 42 = 84\). Mesmo assim, <strong>a prova aceita B</strong>: é a única com a forma certa e a única com \(y(0) = 7\).`) +
      cuidado(r`<strong>O que aconteceu na sua prova.</strong> Você marcou C. Ela tem um termo em \(k\) sem exponencial e uma constante, que é o formato da resposta a uma entrada em rampa, não a uma exponencial. O teste de \(k = 0\) resolve em segundos: a C dá 0, e \(y(0)\) tem de ser 7. Das cinco, só uma passa nesse teste.`)
  };

  Q.p2q5 = {
    titulo: 'Questão 5 da prova', licao: L.yo, certa: 'E',
    enunciado: r`<p>Seja um sistema LIT representado pela equação a diferenças</p>\[y(k+2) + 10.00\,y(k+1) + 25.00\,y(k) = 14.0\,u(k)\]<p>Obtenha a resposta homogênea (\(y_o\)) do sistema com condições iniciais \(y(0) = 0\) e \(y(1) = 14.0\).</p><p>Obs.: a resposta poderá ser aproximada devido a arredondamentos.</p>`,
    alts: { A: r`\(y_o(k) = 2.800k\,e^{5.0(k-1)}\)`, B: r`\(y_o(k) = 2.800(5.0)^k - 2.800(-5.0)^k\)`, C: r`\(y_o(k) = (14.0)\sin(5.0k)\)`, D: r`\(y_o(k) = (2.800)e^{-5.0k}\)`, E: r`\(y_o(k) = (14.0)k(-5.0)^{k-1}\)` },
    dicas: [r`Resposta homogênea é com a entrada desligada. O \(14.0\,u(k)\) entra na conta?`, r`Calcule \(\Delta\). O que ele diz sobre as raízes?`, r`Com raízes iguais, \(y_o(k) = k\,r^{k-1}y(1) - (k-1)r^k y(0)\). O que sobra quando \(y(0) = 0\)?`],
    fb: {
      A: r`Em equação a diferenças a exponencial é \(r^k\), não \(e^{rk}\). E a raiz é negativa: \(r = -\frac{a_1}{2}\).`,
      B: r`5 e −5 somam 0, mas a soma das raízes é \(-a_1 = -10\). Com \(\Delta = 0\) as duas raízes são iguais.`,
      C: r`Seno só aparece com raízes complexas, \(\Delta < 0\). Aqui \(\Delta = 100 - 100 = 0\).`,
      D: r`Em \(k = 0\) esta dá 2.8, e o enunciado diz \(y(0) = 0\).`
    },
    resolucao: r`<p>Pede só a parte da saída que vem das condições iniciais. O 14.0 aparece duas vezes no enunciado, e só o de \(y(1)\) interessa aqui.</p>` + S.resYo({ r1: -5, r2: -5, y0: 0, y1: 14, b: 14 }) + '<p><strong>Alternativa E.</strong></p>' +
      conferir(r`<strong>Na prova, em vinte segundos.</strong> Pela equação, \(y(2) = -10 \cdot 14 - 25 \cdot 0 = -140\). A E dá \(14 \cdot 2 \cdot (-5)^1 = -140\), e nenhuma das outras chega nesse valor.`)
  };

  /* ================= SIMULADO ================= */
  Q.u2s1 = {
    licao: L.serie, certa: 'B',
    enunciado: r`<p>Obtenha a resposta ao impulso (\(h\)) para o sistema LIT em cascata mostrado na figura abaixo.</p>` + diagrama({ tipo: 'serie' }) +
      r`<p>\(h_1(k) = (6.5)^k\), para todo \(k\).</p><p>\(h_2(k) = (2.6)^k\), para \(k \ge 0\), e zero para \(k < 0\).</p>`,
    alts: {
      A: r`\(h(k) = 1.67(2.6)^k\) para todo \(k\)`, B: r`\(h(k) = 1.67(6.5)^k\) para todo \(k\)`, C: r`\(h(k) = 0.60(6.5)^k\) para todo \(k\)`,
      D: r`\(h(k) = 1.67(6.5)^k\) para \(k \ge 0\) e zero para \(k < 0\)`, E: r`\(h(k) = 0.60(2.6)^k\) para \(k < 0\) e zero para \(k \ge 0\)`
    },
    fb: {
      A: r`Quem sai da soma é \((6.5)^k\), a base do sinal que vale para todo \(k\).`, C: r`0.60 é \(1 - q\). Faltou inverter: a soma é \(\frac{1}{1-q}\).`,
      D: r`Nenhum passo exige \(k \ge 0\). Como \(h_1\) vale para todo \(k\), o resultado também vale.`, E: r`Em \(k = 0\) a soma é \(1 + 0.4 + 0.16 + \cdots\), que não é zero.`
    },
    resolucao: S.resSerie({ a: 6.5, b: 2.6 })
  };
  Q.u2s2 = {
    licao: L.hed2, certa: 'D',
    enunciado: r`<p>Seja um sistema LIT representado pela equação a diferenças</p>\[y(k+2) + 9.80\,y(k+1) + 12.45\,y(k) = 13.60\,u(k+1)\]<p>Obtenha a resposta ao impulso do sistema (\(h(k),\; k \ge 0\)).</p><p>Obs.: a resposta poderá ser aproximada devido a arredondamentos.</p>`,
    alts: { A: r`\(h(k) = 2(1.5)^k - 2(8.3)^k\)`, B: r`\(h(k) = (-1.5)^k - (-8.3)^k\)`, C: r`\(h(k) = 2(-1.5)^{k-1} - 2(-8.3)^{k-1}\)`, D: r`\(h(k) = 2(-1.5)^k - 2(-8.3)^k\)`, E: r`\(h(k) = 2(-1.5)^k + 2(-8.3)^k\)` },
    fb: {
      A: r`As raízes têm o sinal trocado: a soma delas é \(-9.80\).`, B: r`Falta o \(\frac{b}{r_1-r_2} = \frac{13.6}{6.8}\). Em \(k = 1\) esta dá 6.8, e \(h(1) = 13.6\).`,
      C: r`Esse é o expoente da entrada \(u(k)\). Aqui a entrada é \(u(k+1)\), e o expoente \(k-1\) vira \(k\).`, E: r`Em \(k = 0\) esta dá 4, e \(h(0) = 0\). Entre as duas exponenciais há um sinal de menos.`
    },
    resolucao: S.resHED2({ r1: -1.5, r2: -8.3, b: 13.6, adv: 1 })
  };
  Q.u2s3 = {
    licao: L.diag, certa: 'A',
    enunciado: r`<p>Considere um sistema LIT digital com entrada \(u\) e saída \(y\), representado pelo diagrama abaixo.</p>` + diagrama({ tipo: 'delay', a: 0.5, b0: 3, b1: -2 }) + r`<p>Obtenha um modelo de entrada-saída para esse sistema.</p>`,
    alts: {
      A: r`\(y(k+1) = 0.5y(k) + 3u(k) - 2u(k+1)\)`, B: r`\(y(k+1) = 0.5y(k) - 2u(k) + 3u(k+1)\)`, C: r`\(y(k+1) = 0.5y(k) + 3u(k+1) - 2u(k+2)\)`,
      D: r`\(y(k+1) = 3y(k) + 0.5u(k) - 2u(k+1)\)`, E: r`\(y(k+1) = 0.5y(k) + 3u(k) - 2u(k)\)`
    },
    fb: {
      B: r`3 e −2 estão trocados. O 3 sai depois do D, então traz \(u(k)\).`, C: r`Os dois termos de \(u\) estão um instante adiantados. Quem sai do D é \(x(k)\).`,
      D: r`Quem multiplica \(y(k)\) é o ganho da volta, que liga a saída do D ao somador da entrada: é o 0.5.`, E: r`O −2 sai antes do D, então o \(u\) dele ainda não foi atrasado: é \(u(k+1)\).`
    },
    resolucao: S.resDiag({ a: 0.5, b0: 3, b1: -2 })
  };
  Q.u2s4 = {
    licao: L.ed1, certa: 'C',
    enunciado: r`<p>Seja um sistema LIT digital com entrada \(u\) e saída \(y\), representado pelo modelo</p>\[y(k+1) = 4y(k) + 8u(k)\]<p>Obtenha a resposta do sistema a uma entrada \(u(k) = 4^k,\; k \ge 0\), com condição inicial \(y(0) = 3\).</p><p>Dica: use Transformada Z para obter \(y_p\).</p>`,
    alts: { A: r`\(y(k) = 3(4)^k + 8(4)^{k-1}\)`, B: r`\(y(k) = 8(4)^k + 3k(4)^{k-1}\)`, C: r`\(y(k) = 3(4)^k + 8k(4)^{k-1}\)`, D: r`\(y(k) = 3(4)^k + 8k(4)^k\)`, E: r`\(y(k) = 0.267(4)^k - 0.800k - 0.267\)` },
    fb: {
      A: r`Faltou o \(k\) da raiz repetida. Em \(k = 0\) esta dá 5, e \(y(0) = 3\).`, B: r`Os papéis estão trocados: \(y(0) = 3\) fica em \(y_o\), e \(b = 8\) fica em \(y_p\). Em \(k = 0\) esta dá 8.`,
      D: r`Confira \(y(1)\): pela equação é \(4 \cdot 3 + 8 \cdot 1 = 20\), e esta dá 44. A linha 7 pede \(\frac{1}{4}k\,4^k = k\,4^{k-1}\).`, E: r`Em \(k = 0\) esta dá 0, e \(y(0) = 3\).`
    },
    resolucao: S.resED1({ a: 4, b: 8, y0: 3, r: 4 })
  };
  Q.u2s5 = {
    licao: L.yo, certa: 'E',
    enunciado: r`<p>Seja um sistema LIT representado pela equação a diferenças</p>\[y(k+2) + 3.00\,y(k+1) + 2.25\,y(k) = 9.0\,u(k)\]<p>Obtenha a resposta homogênea (\(y_o\)) do sistema com condições iniciais \(y(0) = 0\) e \(y(1) = 6.0\).</p><p>Obs.: a resposta poderá ser aproximada devido a arredondamentos.</p>`,
    alts: { A: r`\(y_o(k) = (9.0)k(-1.5)^{k-1}\)`, B: r`\(y_o(k) = (6.0)k(1.5)^{k-1}\)`, C: r`\(y_o(k) = (6.0)(-1.5)^k\)`, D: r`\(y_o(k) = (6.0)\sin(1.5k)\)`, E: r`\(y_o(k) = (6.0)k(-1.5)^{k-1}\)` },
    fb: {
      A: r`9.0 é o número da entrada, e ela não entra em \(y_o\). Em \(k = 1\) esta dá 9, e \(y(1) = 6\).`, B: r`O sinal da raiz está trocado: \(r = -\frac{a_1}{2} = -1.5\).`,
      C: r`Em \(k = 0\) esta dá 6, e \(y(0) = 0\). Raiz repetida traz um \(k\) na frente.`, D: r`Seno só com raízes complexas. Aqui \(\Delta = 9 - 9 = 0\).`
    },
    resolucao: S.resYo({ r1: -1.5, r2: -1.5, y0: 0, y1: 6, b: 9 })
  };
})(window);
