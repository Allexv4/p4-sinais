/* Só as contas: como escrever cada questão na prova, sem comentários.
   Cada entrada: t = título, dado = o que o enunciado dá, linhas = LaTeX (uma linha por item),
   conf = conferência de rascunho, obs = aviso curto. Usado por <div data-contas="id">. */
(function (g) {
  'use strict';
  const C = g.Curso.CONTAS, r = String.raw;
  const fim = (s, l) => r`${s}\quad\textbf{(${l})}`; // a última linha vai numa caixa (curso.js)

  /* ================= PROVA 1 ================= */
  C.p1q1 = {
    t: 'Prova 1, questão 1', dado: r`\(g(k) = h(k) = 4^k,\ k \ge 0\). Pede \((g*h)(k)\).`,
    linhas: [r`(g*h)(k) = \sum_{n=0}^{k} a^n\,a^{k-n} = \sum_{n=0}^{k} a^k = (k+1)\,a^k`, fim(r`(g*h)(k) = (k+1)\,4^k`, 'C')],
    conf: r`\(k = 1\): \(1\cdot 4 + 4\cdot 1 = 8 = 2\cdot 4\).`
  };
  C.p1q2 = {
    t: 'Prova 1, questão 2', dado: r`\(u\) e \(h\) dados em vetor. Pede \((u*h)(1)\).`,
    linhas: [r`(u*h)(1) = \sum_n u(n)\,h(1-n)`, r`= u(0)h(1) + u(1)h(0) + u(2)h(-1) + u(3)h(-2) + u(4)h(-3)`, r`= 0\cdot 9 + 0\cdot 4 + 1\cdot(-3) + (-4)\cdot 7 + 9\cdot(-3)`, r`= 0 + 0 - 3 - 28 - 27`, fim(r`(u*h)(1) = -58`, 'D')],
    conf: r`em todo par os índices somam 1; \(n\) vai de 0 (início de \(u\)) a 4 (\(h\) começa em \(-3\)).`
  };
  C.p1q3 = {
    t: 'Prova 1, questão 3', dado: r`\(F(z) = \frac{z^3}{(z-1)^2(z-2)}\). Pede \(f(k)\).`,
    linhas: [
      r`\frac{F(z)}{z} = \frac{z^2}{(z-1)^2(z-2)} = \frac{A}{z-2} + \frac{B_0}{(z-1)^2} + \frac{B_1}{z-1}`,
      r`A = \frac{z^2}{(z-1)^2}\Big|_{z=2} = \frac{4}{1} = 4 \qquad B_0 = \frac{z^2}{z-2}\Big|_{z=1} = \frac{1}{-1} = -1`,
      r`B_1 = \frac{d}{dz}\left[\frac{z^2}{z-2}\right]_{z=1} = \frac{2z(z-2) - z^2}{(z-2)^2}\Big|_{z=1} = \frac{-2 - 1}{1} = -3`,
      r`F(z) = 4\,\frac{z}{z-2} - \frac{z}{(z-1)^2} - 3\,\frac{z}{z-1}`,
      fim(r`f(k) = 4\cdot 2^k - k - 3 = 2^{k+2} - k - 3`, 'A')
    ],
    conf: r`\(f(0) = 4 - 3 = 1 = \lim_{z\to\infty} F(z)\).`
  };
  C.p1q4 = {
    t: 'Prova 1, questão 4', dado: r`\(f(k) = 4^k\sin(k\pi/6)\). Pede \(F(z)\).`,
    linhas: [
      r`a^k\sen(k\phi) \;\leftrightarrow\; \frac{z\,\omega}{(z-\alpha)^2 + \omega^2},\qquad \alpha = a\cos\phi,\quad \omega = a\sen\phi`,
      r`\alpha = 4\cdot 0.866 = 3.464 \qquad \omega = 4\cdot 0.500 = 2.000`,
      fim(r`F(z) = \frac{2.000\,z}{(z-3.464)^2 + 2.000^2}`, 'D')
    ],
    conf: r`\(f(0) = 0 = \lim_{z\to\infty} F(z)\).`
  };
  C.p1q5 = {
    t: 'Prova 1, questão 5', dado: r`\(u(k)\) escrito como soma de seis impulsos. Pede o vetor.`,
    linhas: [
      r`c\,\delta(k - k_0) \;\Rightarrow\; u(k_0) = c`,
      r`u(-2) = 2,\quad u(-1) = -4,\quad u(0) = -5 \qquad u(1) = 7,\quad u(2) = 4,\quad u(3) = -7`,
      fim(r`u = (2,\ -4,\ \mathbf{-5},\ 7,\ 4,\ -7)`, 'E')
    ]
  };

  /* ================= PROVA 2 ================= */
  C.p2q1 = {
    t: 'Prova 2, questão 1', dado: r`\(h_1(k) = 7.6^k\) (todo \(k\)) e \(h_2(k) = 1.9^k\) (\(k \ge 0\)) em série. Pede \(h\).`,
    linhas: [
      r`h(k) = \sum_{n=0}^{\infty} h_2(n)\,h_1(k-n) = \sum_{n=0}^{\infty} 1.9^n\,7.6^{k-n}`,
      r`= 7.6^k\sum_{n=0}^{\infty}\left(\frac{1.9}{7.6}\right)^n = 7.6^k\cdot\frac{1}{1 - 0.25}`,
      fim(r`h(k) = 1.33\,(7.6)^k\ \text{ para todo } k`, 'E')
    ],
    conf: r`razão \(0.25 < 1\): a série converge para todo \(k\).`
  };
  C.p2q2 = {
    t: 'Prova 2, questão 2', dado: r`\(y(k+2) + 17.10\,y(k+1) + 36.50\,y(k) = 12.10\,u(k+1)\). Pede \(h(k)\).`,
    linhas: [
      r`\Delta = 17.1^2 - 4\cdot 36.5 = 292.41 - 146 = 146.41 \qquad \sqrt{\Delta} = 12.1`,
      r`r = \frac{-17.1 \pm 12.1}{2} \quad\Rightarrow\quad r_1 = -2.5,\quad r_2 = -14.6`,
      r`h(k) = \frac{r_1^{k-1} - r_2^{k-1}}{r_1 - r_2} \qquad h_y(k) = b\,h(k+1) = \frac{b\,(r_1^k - r_2^k)}{r_1 - r_2}`,
      r`h_y(k) = \frac{12.1\left[(-2.5)^k - (-14.6)^k\right]}{-2.5 + 14.6} = \frac{12.1}{12.1}\left[(-2.5)^k - (-14.6)^k\right]`,
      fim(r`h(k) = (-2.5)^k - (-14.6)^k`, 'A')
    ],
    conf: r`pela recorrência \(h(0) = 0\) e \(h(1) = 12.1\); pela resposta \(1 - 1 = 0\) e \(-2.5 + 14.6 = 12.1\).`
  };
  C.p2q3 = {
    t: 'Prova 2, questão 3', dado: r`Diagrama com um D: volta pelo ganho \(a\), \(b_0\) depois do D e \(b_1\) antes. Pede a equação.`,
    linhas: [
      r`x(k+1) = u(k) + a\,x(k) \qquad y(k) = b_0\,x(k) + b_1\,x(k+1)`,
      r`y(k+1) = b_0\,x(k+1) + b_1\,x(k+2)`,
      r`= b_0\left[u(k) + a\,x(k)\right] + b_1\left[u(k+1) + a\,x(k+1)\right]`,
      r`= a\left[b_0\,x(k) + b_1\,x(k+1)\right] + b_0\,u(k) + b_1\,u(k+1)`,
      fim(r`y(k+1) = a\,y(k) + b_0\,u(k) + b_1\,u(k+1)`, 'B')
    ],
    obs: r`\(x(k)\) é o fio que sai do D; o que entra é \(x(k+1)\). <a href="../desenhos/prova2-questao3.png">Desenho com os fios marcados</a>.`
  };
  C.p2q4 = {
    t: 'Prova 2, questão 4', dado: r`\(y(k+1) = 6y(k) + 7u(k)\), \(u(k) = 6^k\), \(y(0) = 7\). Pede \(y(k)\).`,
    linhas: [
      r`y_o(k) = a^k\,y(0) = 7\cdot 6^k`,
      r`H(z) = \frac{7}{z-6} \qquad U(z) = \frac{z}{z-6} \qquad Y_p(z) = H(z)\,U(z) = \frac{7z}{(z-6)^2}`,
      r`\frac{z}{(z-a)^2} \;\leftrightarrow\; k\,a^{k-1} \quad\Rightarrow\quad y_p(k) = 7k\cdot 6^{k-1}`,
      fim(r`y(k) = 7\cdot 6^k + 7k\cdot 6^{k-1}`, 'B')
    ],
    conf: r`\(y(1) = 6\cdot 7 + 7\cdot 1 = 49\); pela resposta \(42 + 7 = 49\).`,
    obs: r`A alternativa B foi impressa como \(7(6)^k + 7k(6)^k\), com o expoente errado. Ela é a única com a mesma forma: marque B.`
  };
  C.p2q5 = {
    t: 'Prova 2, questão 5', dado: r`\(y(k+2) + 10\,y(k+1) + 25\,y(k) = 14\,u(k)\), \(y(0) = 0\), \(y(1) = 14\). Pede \(y_o\).`,
    linhas: [
      r`\Delta = 10^2 - 4\cdot 25 = 0 \quad\Rightarrow\quad r = \frac{-10}{2} = -5\ \text{(dupla)}`,
      r`h(k) = (k-1)\,r^{k-2} \qquad y_o(k) = h(k+1)\,y(1) - a_0\,h(k)\,y(0)`,
      r`y_o(k) = 14\cdot k\,(-5)^{k-1} - 25\cdot h(k)\cdot 0`,
      fim(r`y_o(k) = 14k\,(-5)^{k-1}`, 'E')
    ],
    conf: r`pela recorrência \(y(2) = -10\cdot 14 - 25\cdot 0 = -140\); pela resposta \(14\cdot 2\cdot(-5) = -140\).`
  };

  /* ================= LISTA 1 ================= */
  C.t1q1 = {
    t: 'Lista 1, questão 1', dado: r`\(f(k) = k\) e \(g(k) = (\sqrt2)^k\cos(k\pi/4)\). Pede \(f*g\) pela TZ.`,
    linhas: [
      r`F(z) = \frac{z}{(z-1)^2} \qquad \alpha = \sqrt2\cos\tfrac{\pi}{4} = 1,\quad \omega = \sqrt2\sen\tfrac{\pi}{4} = 1 \qquad G(z) = \frac{z(z-1)}{(z-1)^2 + 1}`,
      r`Y(z) = F(z)\,G(z) = \frac{z^2}{(z-1)\left[(z-1)^2 + 1\right]}`,
      r`\frac{Y(z)}{z} = \frac{A_1}{z-1} + \frac{C(z-1) + D}{(z-1)^2 + 1}`,
      r`A_1 = \frac{z}{(z-1)^2 + 1}\Big|_{z=1} = 1 \qquad P = \frac{z}{z-1}\Big|_{z=1+j} = \frac{1+j}{j} = 1 - j`,
      r`C = \frac{\operatorname{Im}P}{\omega} = -1 \qquad D = \frac{\operatorname{Re}P}{\omega} = 1`,
      r`Y(z) = \frac{z}{z-1} - \frac{z(z-1)}{(z-1)^2 + 1} + \frac{z}{(z-1)^2 + 1}`,
      fim(r`(f*g)(k) = 1 + (\sqrt2)^k\sen(k\pi/4) - (\sqrt2)^k\cos(k\pi/4)`, 'D')
    ],
    conf: r`pela soma \((f*g)(1) = 1\) e \((f*g)(2) = 3\); pela resposta \(1 + 1 - 1 = 1\) e \(1 + 2 - 0 = 3\).`
  };
  C.t1q2 = {
    t: 'Lista 1, questão 2', dado: r`\(f(k) = 12(4.85)^k\), \(k \ge 0\). Pede \(F(z)\).`,
    linhas: [r`a^k \;\leftrightarrow\; \frac{z}{z-a}`, fim(r`F(z) = \frac{12z}{z - 4.85}`, 'C')],
    conf: r`\(\lim_{z\to\infty} F(z) = 12 = f(0)\).`
  };
  C.t1q3 = {
    t: 'Lista 1, questão 3', dado: r`\(g = \sigma * f * f\). Pede \(G(z)\).`,
    linhas: [r`G(z) = \Z[\sigma]\cdot F(z)\cdot F(z) = \frac{z}{z-1}\cdot\frac{12z}{z-4.85}\cdot\frac{12z}{z-4.85}`, fim(r`G(z) = \frac{144z^3}{(z-1)(z-4.85)^2}`, 'D')],
    conf: r`\(\lim_{z\to\infty} G(z) = 144 = 1\cdot 12\cdot 12 = g(0)\).`
  };
  C.t1q4 = {
    t: 'Lista 1, questão 4', dado: r`Inverter \(G(z) = \frac{144z^3}{(z-1)(z-4.85)^2}\). Pede \(g(k)\).`,
    linhas: [
      r`\frac{G(z)}{z} = \frac{144z^2}{(z-1)(z-4.85)^2} = \frac{A}{z-1} + \frac{B_0}{(z-4.85)^2} + \frac{B_1}{z-4.85}`,
      r`A = \frac{144z^2}{(z-4.85)^2}\Big|_{z=1} = \frac{144}{14.8225} = 9.71`,
      r`B_0 = \frac{144z^2}{z-1}\Big|_{z=4.85} = \frac{3387.24}{3.85} = 879.80`,
      r`B_1 = \frac{288z(z-1) - 144z^2}{(z-1)^2}\Big|_{z=4.85} = \frac{5377.68 - 3387.24}{14.8225} = 134.29`,
      r`\frac{z}{(z-a)^2} \;\leftrightarrow\; k\,a^{k-1}`,
      fim(r`g(k) = 9.71 + 879.80\,k(4.85)^{k-1} + 134.29(4.85)^k`, 'B')
    ],
    conf: r`\(g(0) = 9.71 + 134.29 = 144 = 12\cdot 12\).`
  };
  C.t1q5 = {
    t: 'Lista 1, questão 5', dado: r`\(g = 5^k\) e \(h = 14^k\), \(k \ge 0\). Pede \((g*h)(k)\).`,
    linhas: [r`(g*h)(k) = \frac{a^{k+1} - b^{k+1}}{a - b} = \frac{5^{k+1} - 14^{k+1}}{5 - 14}`, fim(r`(g*h)(k) = \frac{14^{k+1} - 5^{k+1}}{9}`, 'B')],
    conf: r`\(k = 0\): \(\frac{14 - 5}{9} = 1 = g(0)h(0)\).`
  };
  C.t1q6 = {
    t: 'Lista 1, questão 6', dado: r`\(g = h = 5^k\), \(k \ge 0\). Pede \((g*h)(k)\).`,
    linhas: [r`a = b:\quad (g*h)(k) = \sum_{n=0}^{k} a^k = (k+1)\,a^k`, fim(r`(g*h)(k) = (k+1)\,5^k`, 'D')],
    conf: r`\(k = 1\): \(1\cdot 5 + 5\cdot 1 = 10 = 2\cdot 5\).`
  };
  C.t1q7 = {
    t: 'Lista 1, questão 7', dado: r`\(g = a^k\), \(h = b^k\), \(a = 5 + j14\), \(b = 5 - j14\). Pede \((g*h)(k)\).`,
    linhas: [
      r`(g*h)(k) = \frac{a^{k+1} - b^{k+1}}{a - b} \qquad a - b = j28`,
      r`R = \sqrt{5^2 + 14^2} = 14.87 \qquad \phi = \operatorname{arctg}\frac{14}{5} = 1.23`,
      r`a^{k+1} - b^{k+1} = R^{k+1}\left[e^{j(k+1)\phi} - e^{-j(k+1)\phi}\right] = R^{k+1}\cdot 2j\sen\big((k+1)\phi\big)`,
      r`(g*h)(k) = \frac{R^{k+1}\cdot 2j\sen\big((k+1)\phi\big)}{2j\cdot 14}`,
      fim(r`(g*h)(k) = \frac{14.87^{k+1}}{14}\sen\big(1.23(k+1)\big)`, 'A')
    ],
    conf: r`\(k = 0\): \(\frac{R\sen\phi}{14} = \frac{14}{14} = 1 = g(0)h(0)\).`
  };
  C.t1q8 = {
    t: 'Lista 1, questão 8', dado: r`\(u\) e \(h\) dados em vetor. Pede \(u*h\) inteiro; as alternativas só mudam o negrito.`,
    linhas: [
      r`k_{\text{início}} = -4 + (-2) = -6 \quad\Rightarrow\quad k = 0 \text{ é o 7º valor}`,
      r`(u*h)(0) = 3\cdot 13 - 5\cdot 17 + 4\cdot 9 + 8\cdot 4 + 2\cdot(-3) + 1\cdot 7 - 4\cdot(-3)`,
      r`= 39 - 85 + 36 + 32 - 6 + 7 + 12 = 35`,
      fim(r`\text{negrito no } 35\text{, o 7º valor}`, 'E')
    ],
    conf: r`1º valor \(3\cdot(-3) = -9\), último \(7\cdot(-20) = -140\), \(13 + 10 - 1 = 22\) valores.`
  };
  C.t1q9 = {
    t: 'Lista 1, questão 9', dado: r`\(u(k) = \cos(1.0472k)\) (todo \(k\)) e \(h(k) = 0.1^k\) (\(k \ge 0\)). Pede \(u*h\).`,
    linhas: [
      r`(h*u)(k) = R\cos(k\phi + \theta) \qquad R_1 = \sum_{n=0}^{\infty} 0.1^n e^{-jn\phi} = \frac{1}{1 - 0.1\,e^{-j\phi}}`,
      r`1 - 0.1\,(0.5 - j\,0.866) = 0.95 + j\,0.0866`,
      r`R = \frac{1}{\sqrt{0.95^2 + 0.0866^2}} = \frac{1}{0.9539} = 1.0483 \qquad \theta = -\operatorname{arctg}\frac{0.0866}{0.95} = -0.0909`,
      fim(r`(h*u)(k) = 1.0483\cos(1.0472k - 0.0909)`, 'C')
    ],
    obs: r`O gabarito escreve 0.0912, que é a tangente \(\frac{0.0866}{0.95}\), não o ângulo. A C é a única com cosseno e \(R = 1.0483\).`
  };

  /* ================= LISTA 2 ================= */
  C.t2q1 = {
    t: 'Lista 2, questão 1', dado: r`\(y(k+2) + 23.60\,y(k+1) + 139.24\,y(k) = 10.2\,u(k)\). Pede \(h(k)\), \(k \ge 1\).`,
    linhas: [
      r`\Delta = 23.6^2 - 4\cdot 139.24 = 556.96 - 556.96 = 0 \quad\Rightarrow\quad r = \frac{-23.6}{2} = -11.8`,
      r`h(k) = (k-1)\,r^{k-2} \qquad h_y(k) = b\,h(k)`,
      fim(r`h(k) = 10.2\,(k-1)(-11.8)^{k-2},\ k \ge 1`, 'B')
    ],
    conf: r`pela recorrência \(h(2) = 10.2\) e \(h(3) = -23.6\cdot 10.2 = -240.72\); pela resposta \(10.2\) e \(10.2\cdot 2\cdot(-11.8) = -240.72\).`
  };
  C.t2q2 = {
    t: 'Lista 2, questão 2', dado: r`\(y(k+2) - 36.40\,y(k+1) + 513.49\,y(k) = 13.5\,u(k)\), \(y(0) = 0\), \(y(1) = 13.5\). Pede \(y_o\).`,
    linhas: [
      r`\Delta = 36.4^2 - 4\cdot 513.49 = 1324.96 - 2053.96 = -729`,
      r`x = \frac{36.4 \pm j27}{2} = 18.2 \pm j\,13.5`,
      r`R = \sqrt{18.2^2 + 13.5^2} = 22.660 \qquad \phi = \operatorname{arctg}\frac{13.5}{18.2} = 0.638`,
      r`h(k) = \frac{R^{k-1}}{\omega}\sen\big[(k-1)\phi\big] \qquad y_o(k) = h(k+1)\,y(1) - a_0\,h(k)\,y(0)`,
      r`y_o(k) = 13.5\cdot\frac{22.660^k}{13.5}\sen(0.638k) - 0`,
      fim(r`y_o(k) = (22.660)^k\sen(0.638k)`, 'B')
    ],
    conf: r`pela recorrência \(y(2) = 36.4\cdot 13.5 = 491.4\); pela resposta \(22.66^2\sen(1.276) = 491.4\).`
  };
  C.t2q3 = {
    t: 'Lista 2, questão 3', dado: r`\(y(k+2) + 5.7\,y(k+1) + 7.9\,y(k) = u(k+1)\), \(y(0) = 4.0\), \(y(1) = 7.3\), \(u(k) = k\). Pede \(x(0)\) e \(x(1)\).`,
    linhas: [
      r`u(k+1) \quad\Rightarrow\quad y(k) = x(k+1)`,
      r`x(1) = y(0) = 4.0 \qquad x(2) = y(1) = 7.3`,
      r`x(2) + 5.7\,x(1) + 7.9\,x(0) = u(0) = 0`,
      r`x(0) = \frac{-7.3 - 5.7\cdot 4.0}{7.9} = \frac{-30.1}{7.9} = -3.810`,
      fim(r`x(0) = -3.810,\quad x(1) = 4.0`, 'E')
    ]
  };
  C.t2q4 = {
    t: 'Lista 2, questão 4', dado: r`\(y(k+2) + 2y(k+1) + 2y(k) = 3.5u(k)\), \(u(k) = k(-1)^{k+1}\), \(y(0) = 0\), \(y(1) = 6.6\). Pede \(y(k)\).`,
    linhas: [
      r`x^2 + 2x + 2 = 0:\quad x = -1 \pm j,\quad R = \sqrt2,\quad \phi = \frac{3\pi}{4}`,
      r`y_o(k) = h(k+1)\,y(1) - a_0\,h(k)\,y(0) = 6.6\,(\sqrt2)^k\sen(3k\pi/4)`,
      r`U(z) = \frac{z}{(z+1)^2} \qquad Y_p(z) = U(z)\cdot\frac{3.5}{z^2 + 2z + 2} = \frac{3.5\,z}{(z+1)^2\left[(z+1)^2 + 1\right]}`,
      r`B_0 = 3.5,\quad B_1 = 0 \qquad P = \frac{3.5}{(z+1)^2}\Big|_{z=-1+j} = -3.5 \;\Rightarrow\; C = 0,\quad D = -3.5`,
      r`y_p(k) = 3.5k(-1)^{k+1} - 3.5(\sqrt2)^k\sen(3k\pi/4)`,
      fim(r`y(k) = 3.1(\sqrt2)^k\sen(3k\pi/4) + 3.5k(-1)^{k+1}`, 'D')
    ],
    conf: r`pela recorrência \(y(2) = -13.2\) e \(y(3) = 16.7\); pela resposta \(-6.2 - 7 = -13.2\) e \(6.2 + 10.5 = 16.7\).`,
    obs: r`Atalho: teste \(k = 0\) e \(k = 1\) nas alternativas antes de calcular \(y_p\). Só uma dá \(y(0) = 0\) e \(y(1) = 6.6\).`
  };
  C.t2q5 = {
    t: 'Lista 2, questão 5', dado: r`Diagrama com dois D, \(a_0 = -8.1\), \(a_1 = -2.0\), \(b_0 = 7.7\), \(b_1 = 8.4\). Pede a ED2.`,
    linhas: [
      r`x_1 = x(k) \qquad x_2 = x(k+1) \qquad \text{entrada do 1º D} = x(k+2)`,
      r`x(k+2) = u(k) + a_1\,x(k+1) + a_0\,x(k) \quad\Rightarrow\quad x(k+2) + 2.0\,x(k+1) + 8.1\,x(k) = u(k)`,
      r`y(k) = b_0\,x(k) + b_1\,x(k+1) = 7.7\,x(k) + 8.4\,x(k+1)`,
      fim(r`y(k+2) + 2.0\,y(k+1) + 8.1\,y(k) = 7.7\,u(k) + 8.4\,u(k+1)`, 'C')
    ],
    conf: r`impulso pelo desenho: \(y(1) = 8.4\), \(y(2) = -9.1\); pela equação: \(8.4\) e \(-2.0\cdot 8.4 + 7.7 = -9.1\).`
  };
})(typeof window !== 'undefined' ? window : globalThis);
