/* Questões das listas (testes): lista 1 (t1q1 a t1q9) e lista 2 (t2q1 a t2q5), com resolução comentada.
   Os números foram conferidos por força bruta (somas e recorrências feitas termo a termo). */
(function (g) {
  'use strict';
  const Q = g.Curso.QUESTOES, S = g.Resolve, r = String.raw, passo = g.Curso.passo, final = g.Curso.final;
  const d = S.d, L = g.LICOES || {};
  const cuidado = h => `<div class="cuidado"><p>${h}</p></div>`, conferir = h => `<div class="conferir"><p>${h}</p></div>`;
  const diagrama = o => `<figure><div data-diagrama='${JSON.stringify(o)}'></div></figure>`;
  const alt = l => `<p><strong>Alternativa ${l}.</strong></p>`;
  const tz = r`\(F(z) = `;

  /* ================= LISTA 1 ================= */
  const base1 = r`<p class="contexto">Para as questões 2 a 4: seja o sinal \(f\) definido por</p>\[f(k) = \begin{cases} 0, & k < 0 \\ 12(4.85)^k, & k \ge 0 \end{cases}\]`;
  const base5 = r`<p class="contexto">Para as questões 5 a 7: sejam os sinais digitais \(g(k) = a^k\) e \(h(k) = b^k\), para \(k \ge 0\), onde \(a\) e \(b\) são escalares (constantes complexas), e \(g(k) = h(k) = 0\) para \(k < 0\).</p>`;

  Q.t1q1 = {
    titulo: 'Questão 1 da lista 1', licao: L.rep, certa: 'D',
    enunciado: r`<p>Use a TZ para obter o resultado da convolução entre os sinais \(f(k) = k\) e \(g(k) = (\sqrt2)^k\cos(k\pi/4)\).</p><p>Obs.: use a propriedade da convolução (note que devemos considerar os sinais nulos para \(k < 0\)).</p>`,
    alts: {
      A: r`\((f*g)(k) = k(\sqrt2)^k\sin(k\pi/4) - k(\sqrt2)^k\cos(k\pi/4)\)`, B: r`\((f*g)(k) = k + (\sqrt2)^k\sin(k\pi/4) - (\sqrt2)^k\cos(k\pi/4)\)`,
      C: r`\((f*g)(k) = k(\sqrt2)^k\sin(k\pi/4)\)`, D: r`\((f*g)(k) = 1 + (\sqrt2)^k\sin(k\pi/4) - (\sqrt2)^k\cos(k\pi/4)\)`, E: r`\((f*g)(k) = k(\sqrt2)^k\cos(k\pi/4)\)`
    },
    dicas: [r`Transforme os dois sinais pela tabela_z (linhas 3 e 9) e multiplique: \(\Z[f*g] = F(z)\,G(z)\).`, r`No produto um \((z-1)\) cancela. Sobram uma raiz simples, 1, e o par complexo de \((z-1)^2 + 1\).`, r`Para o par complexo, calcule \(\frac{z}{z-1}\) em \(z = 1 + j\) e use \(C = \operatorname{Im}/\omega\), \(D = \operatorname{Re}/\omega\) (06-TZ, p. 22).`],
    fb: {
      A: r`Teste \(k = 1\): \((f*g)(1) = f(0)g(1) + f(1)g(0) = 0 + 1 = 1\), e esta dá \(1 - 1 = 0\).`,
      B: r`Teste \(k = 0\): \((f*g)(0) = f(0)g(0) = 0\), e esta dá \(0 + 0 - 1 = -1\). A fração \(\frac{z}{z-1}\) volta como 1, não como \(k\).`,
      C: r`Bate em \(k = 0\) e \(k = 1\). Teste \(k = 2\): \((f*g)(2) = 0\cdot g(2) + 1\cdot g(1) + 2\cdot g(0) = 3\), e esta dá \(2\cdot 2\cdot\sin(\pi/2) = 4\).`,
      E: r`Teste \(k = 2\): \((f*g)(2) = 3\), e esta dá \(2\cdot 2\cdot\cos(\pi/2) = 0\).`
    },
    resolucao: r`<p>Pede a convolução pelo caminho da transformada: transformar os dois sinais, multiplicar e voltar para \(k\). O enunciado avisa que os dois são nulos para \(k < 0\), que é a condição da propriedade.</p>` +
      passo(1, 'Transformar f pela tabela', {
        f: d(r`k \;\leftrightarrow\; \frac{z}{(z-1)^2}`), fonte: 'tabela_z, parte I, linha 3',
        l: r`<p>\(f(k) = k\) é a rampa, exatamente a linha 3.</p>`, c: d(r`F(z) = \frac{z}{(z-1)^2}`)
      }) +
      passo(2, 'Transformar g pela tabela', {
        f: d(r`a^k\cos(k\phi) \;\leftrightarrow\; \frac{z(z-\alpha)}{(z-\alpha)^2 + \omega^2},\qquad \alpha = a\cos\phi,\quad \omega = a\sen\phi`), fonte: 'tabela_z, parte I, linha 9',
        l: r`<p>\(a = \sqrt2\) e \(\phi = \pi/4\), com \(\cos(\pi/4) = \sen(\pi/4) = \frac{\sqrt2}{2}\).</p>`,
        c: d(r`\alpha = \sqrt2\cdot\frac{\sqrt2}{2} = \frac{2}{2} = 1,\qquad \omega = \sqrt2\cdot\frac{\sqrt2}{2} = 1`) + d(r`G(z) = \frac{z(z-1)}{(z-1)^2 + 1}`),
        p: r`Como \(\sqrt2\cdot\sqrt2 = 2\), os números ficam redondos.`
      }) +
      passo(3, 'Multiplicar: a convolução vira produto', {
        f: d(r`\Z[f * g] = F(z)\cdot G(z),\qquad f(k) = g(k) = 0 \text{ para } k < 0`), fonte: 'tabela_z, parte II, linha 8',
        l: r`<p>Chame de \(Y(z)\) a transformada da convolução.</p>`,
        c: d(r`Y(z) = \frac{z}{(z-1)^2}\cdot\frac{z(z-1)}{(z-1)^2+1} = \frac{z^2}{(z-1)\left[(z-1)^2+1\right]}`),
        p: r`Um \((z-1)\) de cima cancela com um dos dois de baixo. Esta fração é o exemplo resolvido de 06-TZ, p. 25 a 27.`
      }) +
      passo(4, 'Dividir por z e escrever a forma da decomposição', {
        f: d(r`\frac{Y(z)}{z} = \frac{A_1}{z - z_1} + \frac{C(z-\alpha) + D\,\omega}{(z-\alpha)^2 + \omega^2}`), fonte: '06-TZ, p. 16 e 20',
        l: r`<p>Raiz simples: \(z_1 = 1\). O fator \((z-1)^2 + 1\) não tem raiz real: é o par complexo \(1 \pm j\), com \(\alpha = 1\) e \(\omega = 1\).</p>`,
        c: d(r`\frac{Y(z)}{z} = \frac{z}{(z-1)\left[(z-1)^2+1\right]} = \frac{A_1}{z-1} + \frac{C(z-1) + D}{(z-1)^2 + 1}`),
        p: r`Para o par complexo a apostila usa duas letras, \(C\) e \(D\), no lugar de duas frações com números complexos.`
      }) +
      passo(5, 'Calcular A₁, da raiz simples', {
        f: d(r`A_1 = (z - z_1)\cdot\frac{N(z)}{D(z)}\Big|_{z = z_1}`), fonte: '06-TZ, p. 16',
        l: r`<p>\(z_1 = 1\). O fator \((z-1)\) cancela e sobra \((z-1)^2 + 1\) embaixo.</p>`,
        c: d(r`A_1 = \frac{z}{(z-1)^2 + 1}\Big|_{z=1} = \frac{1}{0 + 1} = 1`)
      }) +
      passo(6, 'Calcular C e D, do par complexo', {
        f: d(r`P = \frac{N(z_1)}{D_1(z_1)},\quad z_1 = \alpha + j\omega \qquad\Rightarrow\qquad C = \frac{\operatorname{Im}(P)}{\omega},\quad D = \frac{\operatorname{Re}(P)}{\omega}`), fonte: '06-TZ, p. 21 e 22 (lá o número P se chama F)',
        l: r`<p>\(\frac{N(z)}{D_1(z)}\) é o que sobra de \(\frac{Y(z)}{z}\) sem o fator \((z-1)^2 + 1\): \(\frac{z}{z-1}\). E \(z_1 = 1 + j\).</p>`,
        c: d(r`P = \frac{1+j}{(1+j) - 1} = \frac{1+j}{j} = \frac{(1+j)(-j)}{j\,(-j)} = \frac{-j - j^2}{1} = 1 - j`) + d(r`\operatorname{Re}(P) = 1,\quad \operatorname{Im}(P) = -1 \quad\Rightarrow\quad C = \frac{-1}{1} = -1,\quad D = \frac{1}{1} = 1`),
        p: r`Para dividir por \(j\), multiplique em cima e embaixo por \(-j\), porque \(j\cdot(-j) = -j^2 = 1\). É a mesma conta de 06-TZ, p. 26.`
      }) +
      passo(7, 'Devolver o z e voltar para k', {
        f: d(r`C\,\frac{z(z-\alpha)}{(z-\alpha)^2+\omega^2} + D\,\frac{z\,\omega}{(z-\alpha)^2+\omega^2} \;\leftrightarrow\; C\,a^k\cos(k\phi) + D\,a^k\sen(k\phi)`), fonte: '06-TZ, p. 20; tabela_z, linhas 8 e 9',
        l: r`<p>\(A_1 = 1\), \(C = -1\), \(D = 1\). De \(\alpha = \omega = 1\): \(a = \sqrt{1^2 + 1^2} = \sqrt2\) e \(\phi = \operatorname{arctg}(1/1) = \pi/4\). A raiz simples usa a linha 2: \(\frac{z}{z-1} \leftrightarrow 1\).</p>`,
        c: d(r`Y(z) = \frac{z}{z-1} - \frac{z(z-1)}{(z-1)^2+1} + \frac{z}{(z-1)^2+1}`) + d(r`(f*g)(k) = 1 - (\sqrt2)^k\cos(k\pi/4) + (\sqrt2)^k\sen(k\pi/4)`),
        p: r`O \(a\) e o \(\phi\) que voltam são os de \(g\): o par complexo veio dele.`
      }) +
      passo(8, 'Conferir com a soma', {
        f: d(r`(f*g)(k) = \sum_{n=0}^{k} f(n)\,g(k-n)`), fonte: '04-conv_d, p. 6',
        l: r`<p>\(f(n) = n\). \(g(0) = 1\), \(g(1) = \sqrt2\cos(\pi/4) = 1\), \(g(2) = 2\cos(\pi/2) = 0\).</p>`,
        c: d(r`(f*g)(1) = 0\cdot g(1) + 1\cdot g(0) = 1 \qquad (f*g)(2) = 0\cdot g(2) + 1\cdot g(1) + 2\cdot g(0) = 3`) +
          r`<p>Pela resposta: \(1 - \sqrt2\cdot\frac{\sqrt2}{2} + \sqrt2\cdot\frac{\sqrt2}{2} = 1\) e \(1 - 2\cos(\pi/2) + 2\sen(\pi/2) = 1 - 0 + 2 = 3\). Bate.</p>`
      }) + final(d(r`(f*g)(k) = 1 + (\sqrt2)^k\sen(k\pi/4) - (\sqrt2)^k\cos(k\pi/4)`)) + alt('D')
  };

  Q.t1q2 = {
    titulo: 'Questão 2 da lista 1', licao: L.tab, certa: 'C',
    enunciado: base1 + r`<p>Obtenha a Transformada Z para \(f\).</p>`,
    alts: { A: tz + r`\dfrac{12}{z + 4.85}\)`, B: tz + r`\dfrac{12z}{z + 4.85}\)`, C: tz + r`\dfrac{12z}{z - 4.85}\)`, D: tz + r`\dfrac{12}{z - 4.85}\)`, E: 'Nenhuma das alternativas', F: tz + r`\dfrac{z}{z + 4.85}\)` },
    dicas: [r`É uma exponencial que começa em \(k = 0\). Qual linha da tabela_z tem \(a^k\)?`, r`O 12 multiplica o sinal; pela combinação linear, multiplica a transformada também.`],
    fb: {
      A: r`Falta o \(z\) de cima: a linha 6 é \(\frac{z}{z-a}\). E o sinal: \(a = 4.85\) dá \(z - 4.85\).`, B: r`Confira o sinal: a linha 6 tem \(z - a\), e aqui \(a = 4.85\) é positivo.`,
      D: r`Falta o \(z\) de cima: a linha 6 é \(\frac{z}{z-a}\).`, E: r`Uma das alternativas é exatamente a linha 6 da tabela multiplicada por 12.`, F: r`Faltou o 12, e o sinal está trocado: \(a = 4.85\) dá \(z - 4.85\).`
    },
    resolucao: r`<p>Pede a transformada de uma exponencial que começa em \(k = 0\). Ela está pronta na tabela.</p>` +
      passo(1, 'Achar a linha da tabela', {
        f: d(r`a^k \;\leftrightarrow\; \frac{z}{z-a}`), fonte: 'tabela_z, parte I, linha 6',
        l: r`<p>\(a = 4.85\). A tabela soma de \(k = 0\) em diante, e \(f\) é zero antes disso.</p>`, c: d(r`\Z\left[(4.85)^k\right] = \frac{z}{z - 4.85}`)
      }) +
      passo(2, 'Levar o 12 junto', {
        f: d(r`\Z[a_1 f + a_2 g] = a_1 F + a_2 G`), fonte: 'tabela_z, parte II, linha 1',
        l: r`<p>\(a_1 = 12\), e não há segundo sinal.</p>`, c: d(r`F(z) = 12\cdot\frac{z}{z - 4.85} = \frac{12z}{z - 4.85}`),
        p: r`O número que multiplica o sinal multiplica a transformada. O \(z\) de cima continua lá.`
      }) +
      passo(3, 'Conferir com o valor inicial', {
        f: d(r`f(0) = \lim_{z\to\infty} F(z)`), fonte: 'tabela_z, parte II, linha 9',
        l: r`<p>\(f(0) = 12\cdot(4.85)^0 = 12\).</p>`,
        c: d(r`\lim_{z\to\infty}\frac{12z}{z-4.85} = 12`) + r`<p>Bate. As alternativas A, D e F vão a 0 ou a 1 e já caem aqui. Entre B e C decide o sinal: \(a = 4.85\) dá \(z - 4.85\).</p>`
      }) + final(d(r`F(z) = \frac{12z}{z - 4.85}`)) + alt('C')
  };

  Q.t1q3 = {
    titulo: 'Questão 3 da lista 1', licao: L.tab, certa: 'D',
    enunciado: base1 + r`<p>Use a propriedade da convolução para obter a Transformada Z para o sinal \(g\) definido como a convolução abaixo:</p>\[g = \sigma * f * f\]<p>(\(\sigma\) é o degrau unitário). Obtenha \(G(z)\), a Transformada Z de \(g\).</p>`,
    alts: {
      A: r`\(G(z) = \dfrac{144}{z(z - 4.85)^2}\)`, B: r`\(G(z) = \dfrac{144z}{(z-1)(z - 4.85)^2}\)`, C: r`\(G(z) = \dfrac{12z}{(z - 4.85)^2}\)`,
      D: r`\(G(z) = \dfrac{144z^3}{(z-1)(z - 4.85)^2}\)`, E: 'Nenhuma das alternativas', F: r`\(G(z) = \dfrac{1}{z(z + 4.85)^2}\)`
    },
    dicas: [r`A convolução vira produto: \(\Z[\sigma * f * f] = \Z[\sigma]\cdot F(z)\cdot F(z)\).`, r`\(\Z[\sigma] = \frac{z}{z-1}\) (linha 2) e \(F(z)\) é a da questão 2. Quantos \(z\) ficam em cima?`],
    fb: {
      A: r`Valor inicial: \(g(0) = 1\cdot 12\cdot 12 = 144\), e esta fração vai a 0 quando \(z \to \infty\). Cada transformada traz um \(z\) em cima.`,
      B: r`Cada uma das três transformadas traz um \(z\) no numerador: são três, não um.`, C: r`Faltaram o degrau, \(\frac{z}{z-1}\), e o 12 do segundo \(f\).`,
      E: r`Uma das alternativas é exatamente o produto das três transformadas.`, F: r`Faltaram o 144 e o degrau, e o sinal do 4.85 está trocado.`
    },
    resolucao: r`<p>Pede a transformada de uma convolução de três sinais. A propriedade troca cada \(*\) por um produto.</p>` +
      passo(1, 'A propriedade da convolução', {
        f: d(r`\Z[f * g] = F(z)\cdot G(z),\qquad f(k) = g(k) = 0 \text{ para } k < 0`), fonte: 'tabela_z, parte II, linha 8',
        l: r`<p>\(\sigma\) e \(f\) são nulos para \(k < 0\). Aplicando duas vezes:</p>`, c: d(r`G(z) = \Z[\sigma]\cdot F(z)\cdot F(z)`)
      }) +
      passo(2, 'Trocar cada sinal pela transformada', {
        f: d(r`\sigma \;\leftrightarrow\; \frac{z}{z-1}`), fonte: 'tabela_z, parte I, linha 2',
        l: r`<p>\(F(z) = \frac{12z}{z-4.85}\), da questão 2.</p>`,
        c: d(r`G(z) = \frac{z}{z-1}\cdot\frac{12z}{z-4.85}\cdot\frac{12z}{z-4.85} = \frac{144\,z^3}{(z-1)(z-4.85)^2}`),
        p: r`Cada uma das três transformadas traz um \(z\) em cima: \(z^3\). E \(12 \cdot 12 = 144\).`
      }) +
      passo(3, 'Conferir com o valor inicial', {
        f: d(r`g(0) = \lim_{z\to\infty} G(z)`), fonte: 'tabela_z, parte II, linha 9',
        l: r`<p>Com sinais nulos antes da origem, a convolução em \(k = 0\) é só o produto dos valores na origem: \(g(0) = \sigma(0)\cdot f(0)\cdot f(0) = 1\cdot 12\cdot 12 = 144\).</p>`,
        c: d(r`\lim_{z\to\infty}\frac{144z^3}{(z-1)(z-4.85)^2} = 144`) + r`<p>Bate. Nas alternativas A, B, C e F o grau de cima é menor que o de baixo, e o limite dá 0.</p>`
      }) + final(d(r`G(z) = \frac{144z^3}{(z-1)(z - 4.85)^2}`)) + alt('D')
  };

  Q.t1q4 = {
    titulo: 'Questão 4 da lista 1', licao: L.rep, certa: 'B',
    enunciado: base1 + r`<p>Obtenha a expressão para o sinal \(g = \sigma * f * f\) invertendo a Transformada Z de \(g\), i.e. \(G(z)\). Obtenha \(g(k)\) para \(k \ge 0\).</p><p>Obs.: valores estão arredondados para duas casas decimais.</p>`,
    alts: {
      A: r`\(g(k) = 349.20 - 1226.25k(4.85)^{k-1}\)`, B: r`\(g(k) = 9.71 + 879.80k(4.85)^{k-1} + 134.29(4.85)^k\)`, C: r`\(g(k) = 9.71k(4.85)^{k-1}\)`,
      D: r`\(g(k) = 879.80 - 349.20(4.85)^k\)`, E: r`\(g(k) = 1226.25 + 349.20k(4.85)^{k-1} - 879.80(4.85)^k\)`, F: 'Nenhuma das alternativas'
    },
    dicas: [r`Divida \(G(z)\) por \(z\). A raiz 1 é simples e a 4.85 aparece ao quadrado: quantas frações?`, r`\(B_1\) é a derivada de \(\frac{144z^2}{z-1}\) em \(z = 4.85\). Derive antes de substituir.`, r`Teste \(k = 0\): \(g(0) = \sigma(0)\,f(0)\,f(0) = 144\).`],
    fb: {
      A: r`Em \(k = 0\) esta dá 349.20, mas \(g(0) = 1\cdot 12\cdot 12 = 144\).`, C: r`Em \(k = 0\) esta dá 0, e \(g(0) = 144\). Faltam os termos da raiz simples e do \(B_1\).`,
      D: r`Em \(k = 0\): \(879.80 - 349.20 = 530.60\), e \(g(0) = 144\).`, E: r`Em \(k = 0\): \(1226.25 - 879.80 = 346.45\), e \(g(0) = 144\).`,
      F: r`Uma das alternativas passa no teste de \(k = 0\) e no de \(k = 1\).`
    },
    resolucao: r`<p>Pede o caminho de volta para a \(G(z)\) da questão 3. A raiz 1 é simples e a raiz 4.85 aparece ao quadrado: é o caso da raiz repetida, como na questão 3 da prova 1, agora com decimais.</p>` +
      passo(1, 'Dividir os dois lados por z', {
        f: d(r`\frac{G(z)}{z} = \frac{N(z)}{D(z)}`), fonte: '06-TZ, p. 15',
        l: r`<p>Dividir por \(z\) tira um \(z\) do numerador: \(144z^3 \div z = 144z^2\).</p>`, c: d(r`\frac{G(z)}{z} = \frac{144z^2}{(z-1)(z-4.85)^2}`)
      }) +
      passo(2, 'Escrever a forma da decomposição', {
        f: d(r`\frac{N(z)}{D(z)} = \frac{A}{z-z_1} + \frac{B_0}{(z-b)^2} + \frac{B_1}{z-b}`), fonte: '06-TZ, p. 16 (raiz simples) e p. 17 (raiz repetida)',
        l: r`<p>\(z_1 = 1\) e \(b = 4.85\).</p>`, c: d(r`\frac{144z^2}{(z-1)(z-4.85)^2} = \frac{A}{z-1} + \frac{B_0}{(z-4.85)^2} + \frac{B_1}{z-4.85}`)
      }) +
      passo(3, 'Calcular A', {
        f: d(r`A = (z-z_1)\cdot\frac{N(z)}{D(z)}\Big|_{z=z_1}`), fonte: '06-TZ, p. 16',
        l: r`<p>O fator \((z-1)\) cancela e sobra \((z-4.85)^2\) embaixo.</p>`,
        c: d(r`A = \frac{144z^2}{(z-4.85)^2}\Big|_{z=1} = \frac{144}{(1-4.85)^2} = \frac{144}{14.8225} = 9.71`)
      }) +
      passo(4, 'Calcular B₀', {
        f: d(r`B_0 = (z-b)^2\cdot\frac{N(z)}{D(z)}\Big|_{z=b}`), fonte: '06-TZ, p. 17, com j = 0',
        l: r`<p>Agora quem cancela é o \((z-4.85)^2\) inteiro, e sobra \((z-1)\) embaixo. \(4.85^2 = 23.5225\).</p>`,
        c: d(r`B_0 = \frac{144z^2}{z-1}\Big|_{z=4.85} = \frac{144\cdot 23.5225}{3.85} = \frac{3387.24}{3.85} = 879.80`)
      }) +
      passo(5, 'Calcular B₁, com a derivada', {
        f: d(r`B_1 = \frac{d}{dz}\left[(z-b)^2\cdot\frac{N(z)}{D(z)}\right]_{z=b}`), fonte: '06-TZ, p. 17, com j = 1',
        l: r`<p>É a derivada da fração do passo 4, pela regra do quociente, com \(p = 144z^2\), \(p' = 288z\), \(q = z - 1\), \(q' = 1\):</p>` + d(r`\left(\frac{p}{q}\right)' = \frac{p'\,q - p\,q'}{q^2}`),
        c: d(r`B_1 = \frac{288z\,(z-1) - 144z^2}{(z-1)^2}\Big|_{z=4.85} = \frac{288\cdot 4.85\cdot 3.85 - 144\cdot 23.5225}{3.85^2}`) + d(r`B_1 = \frac{5377.68 - 3387.24}{14.8225} = \frac{1990.44}{14.8225} = 134.29`),
        p: r`Primeiro derive, depois troque \(z\) por 4.85.`
      }) +
      passo(6, 'Devolver o z e usar a tabela', {
        f: d(r`\frac{z}{z-1} \leftrightarrow 1,\qquad \frac{z}{(z-a)^2} \leftrightarrow \frac{1}{a}\,k\,a^k = k\,a^{k-1},\qquad \frac{z}{z-a} \leftrightarrow a^k`), fonte: 'tabela_z, linhas 2, 7 e 6',
        l: r`<p>\(a = 4.85\). A linha 7 é \(\frac{az}{(z-a)^2} \leftrightarrow k\,a^k\); sem o \(a\) em cima, divide-se por \(a\).</p>`,
        c: d(r`G(z) = 9.71\,\frac{z}{z-1} + 879.80\,\frac{z}{(z-4.85)^2} + 134.29\,\frac{z}{z-4.85}`) + d(r`g(k) = 9.71 + 879.80\,k\,(4.85)^{k-1} + 134.29\,(4.85)^k`)
      }) +
      passo(7, 'Conferir em k = 0 e k = 1', {
        f: d(r`(\sigma * x)(k) = \sum_{j=0}^{k} x(j)`), fonte: '04-conv_d, p. 14 (convoluir com o degrau é somar)',
        l: r`<p>Com \(x = f * f\): \(f(0) = 12\), \(f(1) = 12\cdot 4.85 = 58.2\), \((f*f)(0) = 12\cdot 12 = 144\) e \((f*f)(1) = 2\cdot 12\cdot 58.2 = 1396.8\).</p>`,
        c: d(r`g(0) = 144,\qquad g(1) = 144 + 1396.8 = 1540.8`) + r`<p>Pela resposta: \(g(0) = 9.71 + 0 + 134.29 = 144.00\) e \(g(1) = 9.71 + 879.80 + 134.29\cdot 4.85 = 9.71 + 879.80 + 651.31 = 1540.82\). Bate, com a diferença dos arredondamentos.</p>`,
        p: r`Na prova, o teste de \(k = 0\) já basta: só a B dá 144.`
      }) + final(d(r`g(k) = 9.71 + 879.80\,k(4.85)^{k-1} + 134.29(4.85)^k`)) + alt('B')
  };

  const conv2 = (n, alfa, beta) => passo(n, 'Conferir com a soma', {
    f: d(r`(g*h)(k) = \sum_{n=0}^{k} g(n)\,h(k-n)`), fonte: '04-conv_d, p. 6',
    l: `<p>${alfa}</p>`, c: beta
  });

  Q.t1q5 = {
    titulo: 'Questão 5 da lista 1', licao: L.expo, certa: 'B',
    enunciado: base5 + r`<p>Obtenha a convolução \((g * h)(k)\), \(k \ge 0\), quando \(a = 5\) e \(b = 14\).</p>`,
    alts: {
      A: r`\((g*h)(k) = \dfrac{14^{k+1} + 5^{k+1}}{9}\)`, B: r`\((g*h)(k) = \dfrac{14^{k+1} - 5^{k+1}}{9}\)`, C: r`\((g*h)(k) = \dfrac{14^k + 5^k}{7}\)`,
      D: r`\((g*h)(k) = 14^k\sin(5k)\)`, E: r`\((g*h)(k) = \dfrac{14^k - 5^k}{33}\)`
    },
    dicas: [r`A soma vai de \(n = 0\) a \(k\). Tire \(14^k\) da soma: sobra \(1 + x + \cdots + x^k\) com \(x = 5/14\).`, r`Teste \(k = 0\): \((g*h)(0) = g(0)h(0) = 1\).`],
    fb: {
      A: r`Em \(k = 0\): \(\frac{14 + 5}{9} \approx 2.1\), mas \((g*h)(0) = g(0)h(0) = 1\). Na fórmula é menos.`, C: r`Em \(k = 0\): \(\frac{1 + 1}{7} \approx 0.29\), e devia dar 1.`,
      D: r`Não há seno aqui: \(a\) e \(b\) são reais. Em \(k = 0\) esta dá 0, e devia dar 1.`, E: r`Em \(k = 0\) esta dá 0, e devia dar 1. O expoente é \(k + 1\).`
    },
    resolucao: r`<p>Pede a convolução de duas exponenciais de bases diferentes, as duas nulas antes da origem.</p>` +
      passo(1, 'Fórmula das exponenciais', {
        f: d(r`(g*h)(k) = \sum_{n=0}^{k} a^n\,b^{k-n} = \frac{a^{k+1} - b^{k+1}}{a - b},\quad a \ne b,\ k \ge 0`), fonte: '04-conv_d, p. 11 e 12',
        l: r`<p>\(a = 5\) e \(b = 14\).</p>`, c: d(r`(g*h)(k) = \frac{5^{k+1} - 14^{k+1}}{5 - 14} = \frac{5^{k+1} - 14^{k+1}}{-9} = \frac{14^{k+1} - 5^{k+1}}{9}`),
        p: r`A soma vai só de 0 a \(k\) porque os dois sinais são nulos antes da origem. A fórmula vem da soma finita \(1 + x + \cdots + x^k\), com \(x = a/b\). No fim, trocar o sinal em cima e embaixo deixa a resposta no formato das alternativas.`
      }) +
      conv2(2, r`\(g(0) = h(0) = 1\), \(g(1) = 5\), \(h(1) = 14\).`, d(r`(g*h)(0) = 1\cdot 1 = 1,\qquad (g*h)(1) = 1\cdot 14 + 5\cdot 1 = 19`) + r`<p>Pela resposta: \(\frac{14 - 5}{9} = 1\) e \(\frac{196 - 25}{9} = \frac{171}{9} = 19\). Bate.</p>`) +
      final(d(r`(g*h)(k) = \frac{14^{k+1} - 5^{k+1}}{9}`)) + alt('B')
  };

  Q.t1q6 = {
    titulo: 'Questão 6 da lista 1', licao: L.expo, certa: 'D',
    enunciado: base5 + r`<p>Obtenha a convolução \((g * h)(k)\), \(k \ge 0\), quando \(a = b = 5\).</p>`,
    alts: { A: r`\((g*h)(k) = (5k)5^k\)`, B: r`\((g*h)(k) = 5^{k+1}\)`, C: r`\((g*h)(k) = (k+5)5^k\)`, D: r`\((g*h)(k) = (k+1)5^k\)`, E: r`\((g*h)(k) = (k-5)5^k\)` },
    dicas: [r`Com a mesma base, quanto vale cada termo \(5^n\cdot 5^{k-n}\)?`, r`De \(n = 0\) a \(n = k\), quantos termos são?`],
    fb: {
      A: r`Em \(k = 0\) esta dá 0, e \((g*h)(0) = g(0)h(0) = 1\).`, B: r`Em \(k = 1\) esta dá 25, mas \((g*h)(1) = g(0)h(1) + g(1)h(0) = 10\).`,
      C: r`Em \(k = 0\) esta dá 5, e devia dar 1.`, E: r`Em \(k = 0\) esta dá \(-5\), e devia dar 1.`
    },
    resolucao: r`<p>Mesma convolução da questão 5, agora com bases iguais. É a conta da lição 2.</p>` +
      passo(1, 'Fórmula com bases iguais', {
        f: d(r`a = b:\quad (g*h)(k) = \sum_{n=0}^{k} a^n\,a^{k-n} = \sum_{n=0}^{k} a^k = (k+1)\,a^k,\quad k \ge 0`), fonte: '04-conv_d, p. 12',
        l: r`<p>\(a = b = 5\).</p>`, c: d(r`(g*h)(k) = (k+1)\,5^k`),
        p: r`Cada termo da soma vale \(5^n\cdot 5^{k-n} = 5^k\), e de \(n = 0\) a \(n = k\) são \(k + 1\) termos.`
      }) +
      conv2(2, r`\(g(0) = h(0) = 1\), \(g(1) = h(1) = 5\).`, d(r`(g*h)(1) = 1\cdot 5 + 5\cdot 1 = 10`) + r`<p>Pela resposta: \((1+1)\cdot 5 = 10\). Bate.</p>`) +
      final(d(r`(g*h)(k) = (k+1)\,5^k`)) + alt('D')
  };

  Q.t1q7 = {
    titulo: 'Questão 7 da lista 1', licao: L.expo, certa: 'A',
    enunciado: base5 + r`<p>Obtenha a convolução \((g * h)(k)\), \(k \ge 0\), quando \(a = 5 + j14\) e \(b = 5 - j14\).</p>`,
    alts: {
      A: r`\((g*h)(k) = \dfrac{14.87^{k+1}}{14}\sin(1.23(k+1))\)`, B: r`\((g*h)(k) = \dfrac{5^k - 14^k}{33}\)`, C: r`\((g*h)(k) = \dfrac{5^{k+1}}{14}\cos(14k)\)`,
      D: r`\((g*h)(k) = \dfrac{5^k}{33}\sin(14k)\)`, E: r`\((g*h)(k) = \dfrac{9k+1}{14}\sin(14k)\)`
    },
    dicas: [r`A fórmula da questão 5 vale para números complexos. Calcule \(a - b\).`, r`Escreva \(a = R\,e^{j\phi}\) e \(b = R\,e^{-j\phi}\), com \(R = \sqrt{5^2 + 14^2}\) e \(\phi = \operatorname{arctg}(14/5)\).`, r`\(e^{j\theta} - e^{-j\theta} = 2j\sen\theta\).`],
    fb: {
      B: r`Em \(k = 0\) esta dá 0, mas \((g*h)(0) = g(0)h(0) = 1\).`, C: r`Em \(k = 0\) esta dá \(\frac{5}{14}\), e devia dar 1.`,
      D: r`Em \(k = 0\) esta dá 0, e devia dar 1.`, E: r`Em \(k = 0\) esta dá 0, e devia dar 1.`
    },
    resolucao: r`<p>Mesma convolução da questão 5, agora com \(a\) e \(b\) complexos. Os dois são conjugados, \(5 \pm j14\), e a resposta tem de sair real.</p>` +
      passo(1, 'A mesma fórmula, com números complexos', {
        f: d(r`(g*h)(k) = \frac{a^{k+1} - b^{k+1}}{a - b},\quad a \ne b`), fonte: '04-conv_d, p. 12',
        l: r`<p>\(a = 5 + j14\) e \(b = 5 - j14\). A conta da soma finita vale para qualquer número, real ou complexo.</p>`,
        c: d(r`a - b = (5 + j14) - (5 - j14) = j28`)
      }) +
      passo(2, 'Passar a e b para a forma polar', {
        f: d(r`a = R\,e^{j\phi},\quad R = \sqrt{\alpha^2 + \omega^2},\quad \operatorname{tg}\phi = \frac{\omega}{\alpha}`), fonte: '01-N_complexos, p. 1 e 4',
        l: r`<p>\(\alpha = 5\) e \(\omega = 14\). O conjugado tem o mesmo \(R\) e o ângulo com o sinal trocado: \(b = R\,e^{-j\phi}\).</p>`,
        c: d(r`R = \sqrt{5^2 + 14^2} = \sqrt{221} = 14.87,\qquad \phi = \operatorname{arctg}\frac{14}{5} = \operatorname{arctg} 2.8 = 1.23`),
        p: r`Na forma polar a potência é fácil: \(a^{k+1} = R^{k+1}e^{j(k+1)\phi}\), porque multiplicar soma os ângulos (01-N_complexos, p. 4). O \(\phi\) está em radianos.`
      }) +
      passo(3, 'Usar Euler e simplificar', {
        f: d(r`e^{j\theta} - e^{-j\theta} = 2j\sen\theta`), fonte: '01-N_complexos, p. 3, fórmula de Euler',
        l: r`<p>\(\theta = (k+1)\phi\) e \(a - b = j28 = 2j\cdot 14\).</p>`,
        c: d(r`(g*h)(k) = \frac{R^{k+1}\left[e^{j(k+1)\phi} - e^{-j(k+1)\phi}\right]}{2j\cdot 14} = \frac{R^{k+1}\cdot 2j\sen((k+1)\phi)}{2j\cdot 14}`) + d(r`(g*h)(k) = \frac{(14.87)^{k+1}}{14}\,\sen\big(1.23(k+1)\big)`),
        p: r`O \(2j\) cancela e a resposta sai real. É a mesma forma do \(h\) de uma ED2 com raízes complexas (12-eds2, p. 9), deslocada de um instante.`
      }) +
      passo(4, 'Conferir em k = 0 e k = 1', {
        f: d(r`(g*h)(k) = \sum_{n=0}^{k} g(n)\,h(k-n)`), fonte: '04-conv_d, p. 6',
        l: r`<p>\((g*h)(0) = g(0)h(0) = 1\) e \((g*h)(1) = g(0)h(1) + g(1)h(0) = b + a = 10\). Na forma polar, \(R\sen\phi = \omega = 14\) e \(R\cos\phi = \alpha = 5\).</p>`,
        c: d(r`\frac{R\sen\phi}{14} = \frac{14}{14} = 1,\qquad \frac{R^2\sen(2\phi)}{14} = \frac{2\,(R\sen\phi)(R\cos\phi)}{14} = \frac{2\cdot 14\cdot 5}{14} = 10`) + '<p>Bate.</p>'
      }) + final(d(r`(g*h)(k) = \frac{14.87^{k+1}}{14}\,\sen\big(1.23(k+1)\big)`)) + alt('A')
  };

  const U8 = [3, -5, 4, 8, 2, 1, -4, 9, 10, 35, -6, 4, 7], H8 = [-3, 7, -3, 4, 9, 17, 13, 25, -7, -20];
  const R8 = [-9, 36, -56, 31, 45, 9, 35, 100, 109, 144, 548, -179, 207, 468, 899, 684, 678, -424, -467, 267, -129, -140];
  const vq = (v, o) => '(' + v.map((x, j) => (j === o ? r`\mathbf{${x}}` : String(x))).join(r`,\allowbreak `) + ')';
  Q.t1q8 = {
    titulo: 'Questão 8 da lista 1', licao: L.conv, certa: 'E',
    enunciado: r`<p>Sejam os sinais \(u\) e \(h\) conforme definidos pelos vetores abaixo:</p>\[u = ` + vq(U8, 4) + r`\]\[h = ` + vq(H8, 2) + r`\]<p>onde os valores em negrito representam a origem (i.e. \(k = 0\)), e os valores não representados são considerados nulos. Obtenha \(u * h\).</p>`,
    alts: { A: 0, B: 1, C: 3, D: 2, E: 6 },
    dicas: [r`As cinco alternativas têm os mesmos números. Só muda o negrito.`, r`Em que \(k\) está o primeiro valor de \(u\)? E o de \(h\)? Na convolução, os índices somam.`, r`Calcule \((u*h)(0) = \sum_n u(n)\,h(-n)\) e procure esse número.`],
    fb: {
      A: r`Este é o primeiro valor, que fica em \(k = -4 + (-2) = -6\), não em \(k = 0\).`, B: r`Este valor fica em \(k = -5\). O vetor começa em \(k = -6\).`,
      C: r`Este valor fica em \(k = -3\). O vetor começa em \(k = -6\).`, D: r`Este valor fica em \(k = -4\). O vetor começa em \(k = -6\): o início de \(u\) mais o início de \(h\).`
    },
    resolucao: r`<p>As cinco alternativas têm os mesmos 22 números, na mesma ordem. Só muda o negrito. A pergunta, então, é: em que posição fica \(k = 0\)?</p>` +
      passo(1, 'Onde começa cada vetor', {
        f: d(r`(u*h)(k) = \sum_n u(n)\,h(k-n)`), fonte: '04-conv_d, p. 4',
        l: r`<p>O negrito de \(u\) é o 5º valor, então o 1º valor de \(u\) está em \(k = -4\). O negrito de \(h\) é o 3º, então o 1º de \(h\) está em \(k = -2\).</p>`,
        c: d(r`k_{\text{início}} = -4 + (-2) = -6`) + r`<p>O 1º valor de \(u * h\) está em \(k = -6\), então \(k = 0\) é o 7º valor.</p>`,
        p: r`Na soma, os índices de \(u\) e de \(h\) sempre somam \(k\) (lição 1). O primeiro produto que não é zero junta o primeiro valor de cada um.`
      }) +
      passo(2, 'Calcular o valor na origem', {
        f: d(r`(u*h)(0) = \sum_n u(n)\,h(0-n)`), fonte: '04-conv_d, p. 4',
        l: r`<p>Os pares têm índices que somam 0: de \(u(-4)h(4)\) até \(u(2)h(-2)\). Para \(n > 2\), \(h(-n)\) cai antes do início de \(h\) e vale 0. Os valores: \(u(-4), \dots, u(2) = 3, -5, 4, 8, 2, 1, -4\) e \(h(4), \dots, h(-2) = 13, 17, 9, 4, -3, 7, -3\).</p>`,
        c: d(r`(u*h)(0) = 3\cdot 13 + (-5)\cdot 17 + 4\cdot 9 + 8\cdot 4 + 2\cdot(-3) + 1\cdot 7 + (-4)\cdot(-3)`) + d(r`(u*h)(0) = 39 - 85 + 36 + 32 - 6 + 7 + 12 = 35`) + r`<p>O 7º número das alternativas é 35. Bate.</p>`
      }) +
      passo(3, 'Conferir o primeiro e o último valor', {
        f: d(r`(u*h)(k_{\text{início}}) = u(\text{1º})\cdot h(\text{1º})`), fonte: '04-conv_d, p. 4',
        l: r`<p>\(u\) vai de \(k = -4\) a \(k = 8\); \(h\) de \(k = -2\) a \(k = 7\).</p>`,
        c: d(r`(u*h)(-6) = u(-4)\,h(-2) = 3\cdot(-3) = -9 \qquad (u*h)(15) = u(8)\,h(7) = 7\cdot(-20) = -140`) + r`<p>São o primeiro e o último número das alternativas, e de \(k = -6\) a \(k = 15\) são \(13 + 10 - 1 = 22\) valores.</p>`,
        p: r`Sem alternativas, o vetor inteiro seria a conta do passo 2 repetida para cada \(k\) de \(-6\) a 15.`
      }) + final(d(r`u*h = (-9,\, 36,\, -56,\, 31,\, 45,\, 9,\, \mathbf{35},\, 100,\, \dots,\, -140)`)) + alt('E')
  };
  Object.keys(Q.t1q8.alts).forEach(l => { Q.t1q8.alts[l] = r`<span class="vetor">\(u*h = ` + vq(R8, Q.t1q8.alts[l]) + r`\)</span>`; });

  Q.t1q9 = {
    titulo: 'Questão 9 da lista 1', licao: L.expo, certa: 'C',
    enunciado: r`<p>A convolução entre os sinais \(u(k) = \cos(1.0472k)\) e \(h(k) = \begin{cases} 0.1^k, & k \ge 0 \\ 0, & k < 0 \end{cases}\) é dada por:</p><p><small>No original os dois sinais se chamam \(u\); o segundo é o \(h\).</small></p>`,
    alts: {
      A: r`\((u*h)(k) = 0.0631\cos(1.0472k - 0.0912)\)`, B: r`\((u*h)(k) = 0.0451\cos(1.0472k - 0.0912)\)`, C: r`\((u*h)(k) = 1.0483\cos(1.0472k - 0.0912)\)`,
      D: r`\((u*h)(k) = 1.0483\sin(1.0472k - 0.0254)\)`, E: r`\((u*h)(k) = 1.0483\sin(1.0472k - 0.0233)\)`
    },
    dicas: [r`Use a fórmula do cosseno da apostila de convolução (p. 17): o resultado é \(R\cos(k\phi + \theta)\).`, r`\(R_1 = \sum 0.1^n e^{-jn\phi}\) é uma série geométrica de razão \(0.1\,e^{-j\phi}\).`, r`Escreva \(1 - 0.1\,e^{-j\phi}\) na forma \(x + jy\) e calcule o módulo e o ângulo.`],
    fb: {
      A: r`O \(R\) é \(\frac{1}{|1 - 0.1e^{-j\phi}|}\), que fica perto de 1, porque 0.1 é pequeno.`, B: r`O \(R\) é \(\frac{1}{|1 - 0.1e^{-j\phi}|}\), que fica perto de 1, porque 0.1 é pequeno.`,
      D: r`A fórmula da p. 17 dá cosseno, com o mesmo \(\phi\) da entrada.`, E: r`A fórmula da p. 17 dá cosseno, com o mesmo \(\phi\) da entrada.`
    },
    resolucao: r`<p>Pede a convolução de um cosseno, que existe para todo \(k\), com uma exponencial que começa em \(k = 0\). O resultado é um cosseno com a mesma frequência, outro tamanho e outra fase.</p>` +
      passo(1, 'Fórmula do cosseno', {
        f: d(r`(h*u)(k) = R\cos(k\phi + \theta),\qquad R = |R_1|,\quad \theta = \angle R_1,\quad R_1 = \sum_n h(n)\,e^{-jn\phi}`), fonte: '04-conv_d, p. 17',
        l: r`<p>\(u(k) = \cos(k\phi)\) com \(\phi = 1.0472\), que é \(\pi/3\). \(h(n) = 0.1^n\) para \(n \ge 0\).</p>`,
        p: r`A apostila escreve o cosseno como a média de duas exponenciais complexas e usa, em cada uma, a convolução com \(a^k\) para todo \(k\) (p. 16).`
      }) +
      passo(2, 'Calcular R₁ pela série geométrica', {
        f: d(r`\sum_{n=0}^{\infty} q^n = \frac{1}{1-q},\quad |q| < 1`), fonte: '06-TZ, p. 2',
        l: r`<p>\(R_1 = \sum_{n=0}^{\infty} 0.1^n e^{-jn\phi} = \sum_{n=0}^{\infty}\left(0.1\,e^{-j\phi}\right)^n\), então \(q = 0.1\,e^{-j\phi}\), com \(|q| = 0.1\).</p>`,
        c: d(r`e^{-j\phi} = \cos\phi - j\sen\phi = 0.5 - j\,0.866`) + d(r`1 - q = 1 - 0.1\,(0.5 - j\,0.866) = 0.95 + j\,0.0866`) + d(r`R_1 = \frac{1}{0.95 + j\,0.0866}`),
        p: r`\(e^{-j\phi}\) vem da fórmula de Euler (01-N_complexos, p. 3), com \(\cos(1.0472) = 0.5\) e \(\sen(1.0472) = 0.866\).`
      }) +
      passo(3, 'Módulo e ângulo', {
        f: d(r`\left|\frac{1}{w}\right| = \frac{1}{|w|},\qquad \angle\frac{1}{w} = -\angle w`), fonte: '01-N_complexos, p. 4 (dividir na forma polar)',
        l: r`<p>\(w = 0.95 + j\,0.0866\).</p>`,
        c: d(r`|w| = \sqrt{0.95^2 + 0.0866^2} = \sqrt{0.9025 + 0.0075} = \sqrt{0.91} = 0.9539 \quad\Rightarrow\quad R = \frac{1}{0.9539} = 1.0483`) +
          d(r`\angle w = \operatorname{arctg}\frac{0.0866}{0.95} = \operatorname{arctg}(0.0912) = 0.0909 \quad\Rightarrow\quad \theta = -0.0909`) + d(r`(h*u)(k) = 1.0483\cos(1.0472k - 0.0909)`)
      }) +
      cuidado(r`<strong>O gabarito escreve 0.0912.</strong> Esse número é \(\frac{0.0866}{0.95}\), a tangente do ângulo, e não o ângulo: \(\operatorname{arctg}(0.0912) = 0.0909\). A diferença é pequena. A C é a única alternativa com cosseno e com \(R = 1.0483\). Na prova, marque a C.`) +
      passo(4, 'Conferir em k = 0', {
        f: d(r`(h*u)(k) = \sum_{n} h(n)\,u(k-n)`), fonte: '04-conv_d, p. 4',
        l: r`<p>\(\cos(n\phi)\) para \(n = 0, 1, 2, 3\): \(1;\ 0.5;\ -0.5;\ -1\).</p>`,
        c: d(r`(h*u)(0) = \sum_{n=0}^{\infty} 0.1^n\cos(n\phi) = 1 + 0.05 - 0.005 - 0.001 - \cdots = 1.0440`) + r`<p>Pela resposta: \(1.0483\cos(-0.0909) = 1.0483\cdot 0.9959 = 1.0440\). Bate.</p>`
      }) + final(d(r`(h*u)(k) = 1.0483\cos(1.0472k - 0.0909)`)) + alt('C')
  };

  /* ================= LISTA 2 ================= */

  Q.t2q1 = {
    titulo: 'Questão 1 da lista 2', licao: L.hed2, certa: 'B',
    enunciado: r`<p>Considere um sistema LIT cujo modelo de ED2 está apresentado abaixo:</p>\[y(k+2) + 23.60\,y(k+1) + 139.24\,y(k) = 10.2\,u(k)\]<p>Obtenha a resposta ao impulso do sistema (\(h(k),\ k \ge 1\)).</p><p>Obs.: a resposta poderá ser aproximada devido a arredondamentos.</p>`,
    alts: {
      A: r`\(h(k) = 0.864(k-1)e^{11.8(k-2)}\)`, B: r`\(h(k) = (10.2)(k-1)(-11.8)^{k-2}\)`, C: r`\(h(k) = 0.864(11.8)^{k-1} - 0.864(-11.8)^{k-1}\)`,
      D: r`\(h(k) = (0.864)e^{-11.8k}\)`, E: r`\(h(k) = (10.2)\sin(11.8(k-1))\)`
    },
    dicas: [r`Calcule \(\Delta = a_1^2 - 4a_0\) antes de tudo. Qual dos três casos é este?`, r`Com \(\Delta = 0\): \(h(k) = (k-1)\,r^{k-2}\), com \(r = -a_1/2\). Depois, o \(b\).`],
    fb: {
      A: r`Em equação a diferenças a exponencial é \(r^k\), não \(e^{\dots}\). E a raiz é negativa: \(r = -\frac{a_1}{2}\).`, C: r`Este é o formato de raízes diferentes, mas \(\Delta = 23.6^2 - 4\cdot 139.24 = 0\).`,
      D: r`Teste \(h(2)\): pela recorrência, \(h(2) = 10.2\), e esta dá quase 0.`, E: r`Seno só aparece com \(\Delta\) negativo. Aqui \(\Delta = 0\).`
    },
    resolucao: r`<p>Pede a resposta ao impulso de uma ED2. O caminho é o da lição 9: raízes, fórmula de \(h\), ajuste da entrada. A diferença é que aqui as raízes são iguais.</p>` +
      passo(1, 'Comparar com o modelo', {
        f: d(r`y(k+2) + a_1\,y(k+1) + a_0\,y(k) = b\,u(k)`), fonte: '12-eds2, p. 1 e 23',
        l: r`<p>\(a_1 = 23.60\), \(a_0 = 139.24\) e \(b = 10.2\).</p>`
      }) +
      passo(2, 'Equação característica', {
        f: d(r`x^2 + a_1 x + a_0 = 0,\qquad \Delta = a_1^2 - 4a_0`), fonte: '12-eds2, p. 3',
        c: d(r`\Delta = 23.6^2 - 4\cdot 139.24 = 556.96 - 556.96 = 0`) + d(r`r = \frac{-a_1}{2} = \frac{-23.6}{2} = -11.8 \quad\text{(raiz dupla)}`),
        p: r`Com \(\Delta = 0\) as duas raízes são iguais. Confira: \(r^2 = (-11.8)^2 = 139.24 = a_0\).`
      }) +
      passo(3, 'h do modelo padrão, raízes iguais', {
        f: d(r`h(k) = (k-1)\,r^{k-2},\quad k \ge 1`), fonte: '12-eds2, p. 9, caso b',
        l: r`<p>\(r = -11.8\).</p>`, c: d(r`h(k) = (k-1)(-11.8)^{k-2}`)
      }) +
      passo(4, 'Ajustar a entrada', {
        f: d(r`b\,u(k):\quad h_y(k) = b\,h(k)`), fonte: '12-eds2, p. 23',
        l: r`<p>\(b = 10.2\).</p>`, c: d(r`h_y(k) = 10.2\,(k-1)(-11.8)^{k-2},\quad k \ge 1`)
      }) +
      passo(5, 'Conferir pela recorrência', {
        f: d(r`h(k+2) = -a_1\,h(k+1) - a_0\,h(k) + b\,\delta(k)`), fonte: 'lição 6',
        l: r`<p>Sistema parado: \(h(0) = h(1) = 0\).</p>`,
        c: d(r`k = 0:\ h(2) = 0 - 0 + 10.2 = 10.2 \qquad k = 1:\ h(3) = -23.6\cdot 10.2 - 139.24\cdot 0 = -240.72`) + r`<p>Pela resposta: \(h(2) = 10.2\cdot 1\cdot 1 = 10.2\) e \(h(3) = 10.2\cdot 2\cdot(-11.8) = -240.72\). Bate.</p>`
      }) + final(d(r`h(k) = 10.2\,(k-1)(-11.8)^{k-2},\quad k \ge 1`)) + alt('B')
  };

  Q.t2q2 = {
    titulo: 'Questão 2 da lista 2', licao: L.yo, certa: 'B',
    enunciado: r`<p>Considere um sistema LIT cujo modelo de ED2 está apresentado abaixo:</p>\[y(k+2) - 36.40\,y(k+1) + 513.49\,y(k) = 13.5\,u(k)\]<p>Obtenha a resposta homogênea \(y_o\) do sistema (\(u(k) = 0,\ k \ge 0\)) com condições iniciais \(y(0) = 0\) e \(y(1) = 13.5\).</p><p>Obs.: a resposta poderá ser aproximada devido a arredondamentos.</p>`,
    alts: {
      A: r`\(y_o(k) = (0.742)^k e^{-18.2k}\)`, B: r`\(y_o(k) = (22.660)^k\sin(0.638k)\)`, C: r`\(y_o(k) = 0.742e^{18.2k} - 0.742e^{-18.2k}\)`,
      D: r`\(y_o(k) = (13.5)^k\sin(18.2k)\)`, E: r`\(y_o(k) = 13.5k\,e^{18.2k}\)`
    },
    dicas: [r`Leia \(a_1\) com o sinal: \(a_1 = -36.40\). Calcule \(\Delta\).`, r`Com \(\Delta < 0\) as raízes são \(\alpha \pm j\omega\). Calcule \(R = \sqrt{\alpha^2 + \omega^2}\) e \(\phi = \operatorname{arctg}(\omega/\alpha)\).`, r`\(y_o(k) = h(k+1)\,y(1) - a_0\,h(k)\,y(0)\), e aqui \(y(0) = 0\).`],
    fb: {
      A: r`\(\Delta\) é negativo: as raízes são complexas, e a resposta tem um seno. Em \(k = 0\) esta dá 1, e \(y(0) = 0\).`, C: r`\(\Delta\) é negativo: as raízes são complexas, e a resposta tem um seno, não exponenciais de \(e\).`,
      D: r`O \(R\) é o módulo da raiz, \(\sqrt{18.2^2 + 13.5^2} = 22.66\), e o ângulo é \(\operatorname{arctg}(13.5/18.2)\), não 18.2.`, E: r`O termo com \(k\) na frente é de raízes iguais. Aqui \(\Delta < 0\).`
    },
    resolucao: r`<p>Pede só a parte da saída que vem das condições iniciais, com raízes complexas. O 13.5 que multiplica \(u\) não entra: \(u = 0\).</p>` +
      passo(1, 'Ler os coeficientes com o sinal', {
        f: d(r`y(k+2) + a_1\,y(k+1) + a_0\,y(k) = b\,u(k)`), fonte: '12-eds2, p. 1',
        l: r`<p>\(a_1 = -36.40\) e \(a_0 = 513.49\). \(y(0) = 0\) e \(y(1) = 13.5\).</p>`
      }) +
      passo(2, 'Raízes', {
        f: d(r`x^2 + a_1 x + a_0 = 0,\qquad x = \frac{-a_1 \pm \sqrt{\Delta}}{2}`), fonte: '12-eds2, p. 3',
        c: d(r`\Delta = 36.4^2 - 4\cdot 513.49 = 1324.96 - 2053.96 = -729`) + d(r`x = \frac{36.4 \pm j\sqrt{729}}{2} = \frac{36.4 \pm j27}{2} = 18.2 \pm j\,13.5`),
        p: r`Com \(\Delta\) negativo, \(\sqrt{-729} = j\sqrt{729} = j27\). As raízes são \(\alpha \pm j\omega\), com \(\alpha = 18.2\) e \(\omega = 13.5\).`
      }) +
      passo(3, 'R e φ', {
        f: d(r`R = \sqrt{\alpha^2 + \omega^2},\qquad \phi = \operatorname{arctg}\frac{\omega}{\alpha}`), fonte: '12-eds2, p. 9 e 22; 01-N_complexos, p. 1',
        c: d(r`R = \sqrt{18.2^2 + 13.5^2} = \sqrt{331.24 + 182.25} = \sqrt{513.49} = 22.660`) + d(r`\phi = \operatorname{arctg}\frac{13.5}{18.2} = \operatorname{arctg}(0.742) = 0.638`),
        p: r`\(\alpha\) e \(\omega\) são positivos, então o ponto está no 1º quadrante e o arco tangente já dá o ângulo certo. Repare que \(R^2 = a_0\).`
      }) +
      passo(4, 'h do modelo padrão, raízes complexas', {
        f: d(r`h(k) = \frac{R^{k-1}}{\omega}\,\sen[(k-1)\phi],\quad k \ge 1`), fonte: '12-eds2, p. 9, caso c',
        c: d(r`h(k) = \frac{(22.660)^{k-1}}{13.5}\,\sen[0.638(k-1)]`)
      }) +
      passo(5, 'Resposta homogênea', {
        f: d(r`y_o(k) = h(k+1)\,y(1) - a_0\,h(k)\,y(0)`), fonte: '12-eds2, p. 17',
        l: r`<p>\(y(0) = 0\) zera o segundo termo. \(h(k+1)\) é \(h\) com \(k+1\) no lugar de \(k\): \(\frac{R^k}{\omega}\sen(k\phi)\).</p>`,
        c: d(r`y_o(k) = 13.5\cdot\frac{(22.660)^k}{13.5}\,\sen(0.638k) = (22.660)^k\sen(0.638k)`)
      }) +
      passo(6, 'Conferir pela recorrência', {
        f: d(r`y(k+2) = -a_1\,y(k+1) - a_0\,y(k)`), fonte: 'lição 6',
        c: d(r`y(2) = 36.4\cdot 13.5 - 513.49\cdot 0 = 491.4`) + r`<p>Pela resposta: \(y(2) = 22.66^2\,\sen(1.276) = 513.49\cdot 0.957 = 491.4\). Bate.</p>`
      }) + final(d(r`y_o(k) = (22.660)^k\sen(0.638k)`)) + alt('B')
  };

  Q.t2q3 = {
    titulo: 'Questão 3 da lista 2', licao: L.hed2, certa: 'E',
    enunciado: r`<p>Seja um sistema LIT cujo modelo de entrada/saída de ED2 é</p>\[y(k+2) + 5.7\,y(k+1) + 7.9\,y(k) = u(k+1)\]<p>com condições iniciais \(y(0) = 4.0\) e \(y(1) = 7.3\), e cujo modelo padrão (de estados) é dado pela ED2 abaixo:</p>\[x(k+2) + 5.7\,x(k+1) + 7.9\,x(k) = u(k).\]<p>Obtenha as condições iniciais \(x(0)\) e \(x(1)\) para o modelo padrão de estados considerando \(u(k) = k\), para \(k \ge 0\).</p>`,
    alts: {
      A: r`\(x(0) = -7.576\) e \(x(1) = -3.810\)`, B: r`\(x(0) = -3.526\) e \(x(1) = 4.0\)`, C: r`\(x(0) = -3.810\) e \(x(1) = 7.3\)`,
      D: r`\(x(0) = -11.195\) e \(x(1) = -3.810\)`, E: r`\(x(0) = -3.810\) e \(x(1) = 4.0\)`
    },
    dicas: [r`Com \(u(k+1)\) do lado direito, como \(y\) se escreve a partir de \(x\)? (12-eds2, p. 24)`, r`\(y(k) = x(k+1)\). Ponha \(k = 0\) e \(k = 1\).`, r`Para achar \(x(0)\), escreva o modelo padrão em \(k = 0\). Quanto vale \(u(0)\)?`],
    fb: {
      A: r`\(x(1) = y(0) = 4.0\), porque \(y(k) = x(k+1)\).`, B: r`\(x(1)\) está certo. Refaça \(x(0)\) com o modelo padrão em \(k = 0\): \(x(2) + 5.7x(1) + 7.9x(0) = u(0) = 0\).`,
      C: r`\(x(1)\) é \(y(0)\), não \(y(1)\): em \(y(k) = x(k+1)\), \(k = 0\) dá \(y(0) = x(1)\).`, D: r`\(x(1) = y(0) = 4.0\), porque \(y(k) = x(k+1)\).`
    },
    resolucao: r`<p>Pede as condições iniciais do estado \(x\), sabendo as de \(y\). A chave é a relação entre \(y\) e \(x\) quando a entrada aparece adiantada, \(u(k+1)\).</p>` +
      passo(1, 'Relação entre y e x', {
        f: d(r`y(k+2) + a_1\,y(k+1) + a_0\,y(k) = u(k+1) \quad\Rightarrow\quad y(k) = x(k+1)`), fonte: '12-eds2, p. 23 e 24',
        l: r`<p>\(x\) é a saída do modelo padrão, que tem \(u(k)\) do lado direito.</p>`,
        p: r`O sistema é invariante no tempo: adiantar a entrada um instante adianta a saída um instante. Então quem responde a \(u(k+1)\) é \(x(k+1)\).`
      }) +
      passo(2, 'Achar x(1)', {
        f: d(r`y(0) = x(0 + 1) = x(1)`), fonte: '12-eds2, p. 24',
        l: r`<p>\(y(0) = 4.0\).</p>`, c: d(r`x(1) = 4.0`)
      }) +
      passo(3, 'Achar x(0) com o modelo padrão em k = 0', {
        f: d(r`x(2) + a_1\,x(1) + a_0\,x(0) = u(0) \quad\Rightarrow\quad x(0) = \frac{-y(1) - a_1\,y(0) + u(0)}{a_0}`), fonte: '12-eds2, p. 24',
        l: r`<p>\(x(2) = y(1) = 7.3\), \(x(1) = y(0) = 4.0\), \(a_1 = 5.7\), \(a_0 = 7.9\) e \(u(0) = 0\), porque \(u(k) = k\).</p>`,
        c: d(r`x(0) = \frac{-7.3 - 5.7\cdot 4.0 + 0}{7.9} = \frac{-7.3 - 22.8}{7.9} = \frac{-30.1}{7.9} = -3.810`),
        p: r`O \(u(k) = k\) do enunciado só entra aqui, pelo \(u(0)\), que é 0.`
      }) +
      passo(4, 'Conferir', {
        f: d(r`x(2) = -a_1\,x(1) - a_0\,x(0) + u(0)`), fonte: 'modelo padrão em k = 0',
        l: r`<p>Com os valores achados, o modelo padrão tem de devolver \(x(2) = y(1) = 7.3\).</p>`,
        c: d(r`x(2) = -5.7\cdot 4.0 - 7.9\cdot(-3.810) + 0 = -22.8 + 30.1 = 7.3`) + '<p>Bate.</p>'
      }) + final(d(r`x(0) = -3.810,\qquad x(1) = 4.0`)) + alt('E')
  };

  Q.t2q4 = {
    titulo: 'Questão 4 da lista 2', licao: L.yo, certa: 'D',
    enunciado: r`<p>Seja um sistema LIT cujo modelo é dado por</p>\[y(k+2) + 2y(k+1) + 2y(k) = 3.5u(k).\]<p>Obtenha a resposta ao sinal \(u(k) = k(-1)^{k+1}\), para \(k \ge 0\), considerando \(y(0) = 0\), \(y(1) = 6.6\).</p>`,
    alts: {
      A: r`\(y(k) = 0.9(\sqrt2)^k\sin(3k\pi/4) + 3.5k(-1)^{k+1}\)`, B: r`\(y(k) = 3.1(\sqrt2)^k\sin(3k\pi/4) + 0.9(\sqrt2)^k\cos(3k\pi/4) + 3.5k(-1)^{k+1}\)`,
      C: r`\(y(k) = 3.1(\sqrt2)^k\cos(3k\pi/4) + 3.5k(-1)^{k+1}\)`, D: r`\(y(k) = 3.1(\sqrt2)^k\sin(3k\pi/4) + 3.5k(-1)^{k+1}\)`, E: r`\(y(k) = 0.9(\sqrt2)^k\cos(3k\pi/4) + 3.5k(-1)^{k+1}\)`
    },
    dicas: [r`Separe \(y = y_o + y_p\), como na ED1: \(y_o\) só com \(y(0)\) e \(y(1)\), \(y_p\) só com a entrada.`, r`As raízes de \(x^2 + 2x + 2\) são \(-1 \pm j\): \(R = \sqrt2\), \(\phi = 3\pi/4\).`, r`Antes de calcular \(y_p\), teste \(k = 0\) nas alternativas: \(y(0) = 0\).`],
    fb: {
      A: r`Passa em \(k = 0\). Em \(k = 1\): \(0.9\sqrt2\sin(3\pi/4) + 3.5 = 0.9 + 3.5 = 4.4\), e \(y(1) = 6.6\).`, B: r`Em \(k = 0\) esta dá 0.9, e \(y(0) = 0\).`,
      C: r`Em \(k = 0\) esta dá 3.1, e \(y(0) = 0\).`, E: r`Em \(k = 0\) esta dá 0.9, e \(y(0) = 0\).`
    },
    resolucao: r`<p>Pede a saída completa: condições iniciais e entrada. Como na ED1 (lição 8), separe \(y = y_o + y_p\): \(y_o\) só das condições iniciais, \(y_p\) só da entrada, com o sistema parado. As raízes são complexas.</p>` +
      passo(1, 'Raízes, R e φ', {
        f: d(r`x^2 + a_1 x + a_0 = 0,\qquad x = \alpha \pm j\omega = R\,e^{\pm j\phi}`), fonte: '12-eds2, p. 9 e 22',
        l: r`<p>\(a_1 = 2\), \(a_0 = 2\) e \(b = 3.5\).</p>`,
        c: d(r`x^2 + 2x + 2 = 0:\quad \Delta = 4 - 8 = -4,\quad x = \frac{-2 \pm j2}{2} = -1 \pm j`) + d(r`\alpha = -1,\ \omega = 1,\qquad R = \sqrt{(-1)^2 + 1^2} = \sqrt2,\qquad \phi = \frac{3\pi}{4}`),
        p: r`O ponto \((-1, 1)\) está no 2º quadrante. A calculadora dá \(\operatorname{arctg}(-1) = -\pi/4\), que é o 4º quadrante; somando \(\pi\), \(\phi = 3\pi/4\). É o mesmo sistema do exemplo de 12-eds2, p. 22, e do exemplo de 01-N_complexos, p. 2.`
      }) +
      passo(2, 'Resposta homogênea', {
        f: d(r`y_o(k) = h(k+1)\,y(1) - a_0\,h(k)\,y(0),\qquad h(k) = \frac{R^{k-1}}{\omega}\sen[(k-1)\phi]`), fonte: '12-eds2, p. 9 e 17',
        l: r`<p>\(y(0) = 0\) e \(y(1) = 6.6\). \(h(k+1) = \frac{R^k}{\omega}\sen(k\phi)\).</p>`,
        c: d(r`y_o(k) = 6.6\cdot\frac{(\sqrt2)^k}{1}\,\sen(3k\pi/4) = 6.6\,(\sqrt2)^k\sen(3k\pi/4)`)
      }) +
      passo(3, 'Transformada da entrada', {
        f: d(r`k\,a^k \;\leftrightarrow\; \frac{az}{(z-a)^2}`), fonte: 'tabela_z, parte I, linha 7',
        l: r`<p>\(u(k) = k(-1)^{k+1} = -k(-1)^k\), com \(a = -1\).</p>`,
        c: d(r`U(z) = -\frac{(-1)\,z}{(z+1)^2} = \frac{z}{(z+1)^2}`),
        p: r`\((-1)^{k+1} = -(-1)^k\): o expoente a mais só troca o sinal.`
      }) +
      passo(4, 'Função de transferência e Yp', {
        f: d(r`H(z) = \frac{b}{(z-r_1)(z-r_2)} = \frac{b}{z^2 + a_1 z + a_0},\qquad Y_p(z) = U(z)\,H(z)`), fonte: '12-eds2, p. 10, 20 e 23',
        c: d(r`Y_p(z) = \frac{z}{(z+1)^2}\cdot\frac{3.5}{z^2 + 2z + 2} = \frac{3.5\,z}{(z+1)^2\left[(z+1)^2 + 1\right]}`),
        p: r`\(z^2 + 2z + 2 = (z+1)^2 + 1\): é o par complexo, com \(\alpha = -1\) e \(\omega = 1\).`
      }) +
      passo(5, 'Frações parciais', {
        f: d(r`\frac{Y_p(z)}{z} = \frac{B_0}{(z+1)^2} + \frac{B_1}{z+1} + \frac{C(z-\alpha) + D\,\omega}{(z-\alpha)^2 + \omega^2}`), fonte: '06-TZ, p. 17 e 20 a 22',
        l: r`<p>Raiz dupla \(-1\) e par complexo \(-1 \pm j\).</p>`,
        c: d(r`B_0 = \frac{3.5}{(z+1)^2 + 1}\Big|_{z=-1} = \frac{3.5}{0 + 1} = 3.5`) + d(r`B_1 = \frac{d}{dz}\left[\frac{3.5}{(z+1)^2 + 1}\right]_{z=-1} = \frac{-3.5\cdot 2(z+1)}{\left[(z+1)^2+1\right]^2}\Big|_{z=-1} = 0`) +
          d(r`P = \frac{3.5}{(z+1)^2}\Big|_{z = -1 + j} = \frac{3.5}{j^2} = -3.5 \quad\Rightarrow\quad C = \frac{\operatorname{Im}P}{\omega} = 0,\quad D = \frac{\operatorname{Re}P}{\omega} = -3.5`),
        p: r`Para \(C\) e \(D\), calcula-se na raiz \(\alpha + j\omega\) o que sobra da fração sem o fator do par complexo (na apostila esse número se chama \(F\)).`
      }) +
      passo(6, 'Voltar para k', {
        f: d(r`\frac{z}{(z-a)^2} \leftrightarrow k\,a^{k-1},\qquad \frac{z\,\omega}{(z-\alpha)^2 + \omega^2} \leftrightarrow R^k\sen(k\phi)`), fonte: 'tabela_z, linhas 7 e 8',
        l: r`<p>\(a = -1\); \(R = \sqrt2\), \(\phi = 3\pi/4\) e \(\omega = 1\).</p>`,
        c: d(r`Y_p(z) = 3.5\,\frac{z}{(z+1)^2} - 3.5\,\frac{z\cdot 1}{(z+1)^2 + 1}`) + d(r`y_p(k) = 3.5\,k(-1)^{k-1} - 3.5\,(\sqrt2)^k\sen(3k\pi/4) = 3.5\,k(-1)^{k+1} - 3.5\,(\sqrt2)^k\sen(3k\pi/4)`),
        p: r`\((-1)^{k-1} = (-1)^{k+1}\), porque os expoentes diferem de 2. Repare que \(y_p(0) = 0\) e \(y_p(1) = 3.5 - 3.5\sqrt2\sen(3\pi/4) = 0\): a parte da entrada começa parada.`
      }) +
      passo(7, 'Somar as duas partes', {
        f: d(r`y(k) = y_o(k) + y_p(k)`), fonte: '12-eds2, p. 20',
        c: d(r`y(k) = 6.6(\sqrt2)^k\sen(3k\pi/4) - 3.5(\sqrt2)^k\sen(3k\pi/4) + 3.5k(-1)^{k+1}`) + d(r`y(k) = 3.1\,(\sqrt2)^k\sen(3k\pi/4) + 3.5\,k(-1)^{k+1}`)
      }) +
      passo(8, 'Conferir pela recorrência', {
        f: d(r`y(k+2) = -2\,y(k+1) - 2\,y(k) + 3.5\,u(k)`), fonte: 'lição 6',
        l: r`<p>\(u(0) = 0\) e \(u(1) = 1\cdot(-1)^2 = 1\).</p>`,
        c: d(r`y(2) = -2\cdot 6.6 - 2\cdot 0 + 3.5\cdot 0 = -13.2 \qquad y(3) = -2\cdot(-13.2) - 2\cdot 6.6 + 3.5\cdot 1 = 16.7`) +
          r`<p>Pela resposta: \(y(2) = 3.1\cdot 2\cdot\sen(3\pi/2) + 3.5\cdot 2\cdot(-1)^3 = -6.2 - 7 = -13.2\) e \(y(3) = 3.1\cdot 2\sqrt2\cdot\sen(9\pi/4) + 3.5\cdot 3 = 6.2 + 10.5 = 16.7\). Bate.</p>`
      }) + final(d(r`y(k) = 3.1(\sqrt2)^k\sen(3k\pi/4) + 3.5k(-1)^{k+1}`)) + alt('D')
  };

  Q.t2q5 = {
    titulo: 'Questão 5 da lista 2', licao: L.diag, certa: 'C',
    enunciado: r`<p>Seja um sistema LIT cujo diagrama de blocos está representado na figura abaixo:</p>` + diagrama({ tipo: 'dois' }) +
      r`<p>onde \(a_0 = -8.1\), \(a_1 = -2.0\), \(b_0 = 7.7\) e \(b_1 = 8.4\). Obtenha o modelo de ED2 que representa o sistema.</p>`,
    alts: {
      A: r`\(y(k+2) - 2.0y(k+1) - 8.1y(k) = 8.4u(k+1) + 7.7u(k+2)\)`, B: r`\(y(k+2) + 2.0y(k+1) + 8.1y(k) = 8.4u(k) + 7.7u(k+1)\)`,
      C: r`\(y(k+2) + 2.0y(k+1) + 8.1y(k) = 7.7u(k) + 8.4u(k+1)\)`, D: r`\(y(k+2) + 8.1y(k+1) + 2.0y(k) = 8.4u(k) + 7.7u(k+2)\)`,
      E: r`\(y(k+2) + 2.0y(k+1) + 8.1y(k) = -7.7u(k) - 8.4u(k+1)\)`
    },
    dicas: [r`Chame de \(x(k)\) o fio \(x_1\), que sai do 2º D. Então \(x_2 = x(k+1)\), e o que entra no 1º D é \(x(k+2)\).`, r`Escreva o somador da entrada: \(x(k+2) = u(k) + a_1x(k+1) + a_0x(k)\). Cuidado com os sinais de \(a_1\) e \(a_0\).`, r`\(y(k) = b_0\,x(k) + b_1\,x(k+1)\). Cada \(x\) vira um \(u\) no mesmo instante.`],
    fb: {
      A: r`Os ganhos de baixo valem \(-2.0\) e \(-8.1\) e entram somando. Passando para a esquerda, os sinais trocam: \(+2.0\) e \(+8.1\). E nenhum fio da saída leva \(u(k+2)\).`,
      B: r`\(b_0\) pega o fio \(x_1 = x(k)\), depois do 2º D, e leva \(u(k)\). \(b_1\) pega \(x_2 = x(k+1)\) e leva \(u(k+1)\).`,
      D: r`\(a_1\) pega \(x(k+1)\) e \(a_0\) pega \(x(k)\): o 2.0 vai com \(y(k+1)\) e o 8.1 com \(y(k)\).`, E: r`Os ganhos de cima, \(b_0\) e \(b_1\), entram somando, com o sinal que têm: \(+7.7\) e \(+8.4\).`
    },
    resolucao: r`<p>Pede a equação de um desenho com dois delays. É a lição 7 com um D a mais: dar nome aos fios, escrever uma equação por somador e eliminar \(x\).</p>` +
      passo(1, 'Nomear os fios', {
        f: d(r`\text{entra no D: } x(k+1),\qquad \text{sai do D: } x(k)`), fonte: '12-eds2, p. 27; lição 7',
        l: r`<p>Chame de \(x(k)\) o fio que sai do 2º D, o \(x_1\) do desenho. O fio que entra nesse D, o \(x_2\), é \(x(k+1)\). E o que entra no 1º D é \(x(k+2)\).</p>` + diagrama({ tipo: 'dois', fios: true })
      }) +
      passo(2, 'Somadores de baixo e da entrada', {
        f: d(r`\text{saída do somador} = \text{soma do que chega nele}`), fonte: '08-Sistemas-digital, p. 2',
        l: r`<p>Embaixo chegam \(a_1\,x(k+1)\) e \(a_0\,x(k)\). Na entrada chegam \(u(k)\) e essa soma, e o resultado entra no 1º D.</p>`,
        c: d(r`x(k+2) = u(k) + a_1\,x(k+1) + a_0\,x(k)`) + d(r`x(k+2) - a_1\,x(k+1) - a_0\,x(k) = u(k)`) + d(r`x(k+2) + 2.0\,x(k+1) + 8.1\,x(k) = u(k)`),
        p: r`Aqui os ganhos de baixo se chamam \(a_1\) e \(a_0\) e já valem \(-2.0\) e \(-8.1\). Na apostila (p. 27) eles se chamam \(-a_1\) e \(-a_0\). Passando para a esquerda, os sinais trocam: \(-(-2.0) = +2.0\) e \(-(-8.1) = +8.1\).`
      }) +
      passo(3, 'Somador da saída', {
        f: d(r`\text{saída do somador} = \text{soma do que chega nele}`), fonte: '08-Sistemas-digital, p. 2',
        l: r`<p>\(b_0\) pega o fio \(x(k)\), depois do 2º D. \(b_1\) pega \(x(k+1)\), entre os dois D.</p>`,
        c: d(r`y(k) = b_0\,x(k) + b_1\,x(k+1) = 7.7\,x(k) + 8.4\,x(k+1)`)
      }) +
      passo(4, 'Trocar x por u', {
        f: d(r`y(k) = b\,x(k) \;\Rightarrow\; b\,u(k),\qquad y(k) = x(k+1) \;\Rightarrow\; u(k+1)`), fonte: '12-eds2, p. 28 e 29',
        l: r`<p>Pela linearidade, cada pedaço de \(y\) leva o seu pedaço de \(u\), com o mesmo número e o mesmo instante.</p>`,
        c: d(r`y(k+2) + 2.0\,y(k+1) + 8.1\,y(k) = 7.7\,u(k) + 8.4\,u(k+1)`),
        p: r`É o mesmo argumento da questão 3 da prova 2: \(7.7\,x(k) + 8.4\,x(k+1)\) satisfaz a equação com a entrada \(7.7\,u(k) + 8.4\,u(k+1)\).`
      }) +
      passo(5, 'Conferir com um impulso', {
        f: d(r`u(k) = \delta(k),\quad \text{sistema parado antes de } k = 0`), fonte: '08-Sistemas-digital, p. 13',
        c: r`<p><strong>Pelo desenho.</strong> Em \(k = 0\) os dois D soltam 0: \(y(0) = 0\), e o 1º D recebe \(1 + 0 = 1\). Em \(k = 1\): \(x_2 = 1\), \(x_1 = 0\), \(y(1) = 8.4\cdot 1 = 8.4\), e o 1º D recebe \(0 - 2.0\cdot 1 + 0 = -2\). Em \(k = 2\): \(x_2 = -2\), \(x_1 = 1\), \(y(2) = 8.4\cdot(-2) + 7.7\cdot 1 = -9.1\).</p>` +
          r`<p><strong>Pela equação.</strong> \(k = -1\): \(y(1) = 0 + 0 + 7.7\cdot 0 + 8.4\cdot 1 = 8.4\). \(k = 0\): \(y(2) = -2.0\cdot 8.4 - 8.1\cdot 0 + 7.7\cdot 1 + 8.4\cdot 0 = -9.1\). Bate.</p>`,
        p: r`Os dois caminhos não usam nada um do outro. Se algum sinal estivesse trocado, os números não bateriam.`
      }) + final(d(r`y(k+2) + 2.0\,y(k+1) + 8.1\,y(k) = 7.7\,u(k) + 8.4\,u(k+1)`)) + alt('C')
  };
})(typeof window !== 'undefined' ? window : globalThis);
