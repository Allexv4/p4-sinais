/* Menu, fórmulas (KaTeX), perguntas curtas, questões de múltipla escolha e simulado.
   Para acrescentar uma unidade: inclua os itens em CURSO e crie assets/questoes-uN.js. */
(function (g) {
  'use strict';
  const BASE = (document.currentScript && document.currentScript.src || '').replace(/assets\/curso\.js.*$/, '');

  const CURSO = [
    { u: 'Unidade 1, o essencial', itens: [
      { id: 'u1-1', n: '1', href: 'lessons/0001-impulso-e-convolucao.html', t: 'Impulso, vetor e convolução', q: 'prova 1, Q5 e Q2', d: 'Passar de impulsos para vetor e calcular (u ∗ h)(k) em um ponto.', quest: ['p1q5', 'p1q2'], reforco: true },
      { id: 'u1-2', n: '2', href: 'lessons/0002-convolucao-de-exponenciais.html', t: 'Convolução de exponenciais', q: 'prova 1, Q1', d: 'Convolver duas exponenciais de mesma base contando os termos da soma.', quest: ['p1q1'] },
      { id: 'u1-3', n: '3', href: 'lessons/0003-transformada-z-pela-tabela.html', t: 'Transformada Z pela tabela', q: 'prova 1, Q4', d: 'Ler a tabela nos dois sentidos e usar as linhas do seno e do cosseno.', quest: ['p1q4'] },
      { id: 'u1-4', n: '4', href: 'lessons/0004-z-inversa-fracoes-parciais.html', t: 'Z inversa: frações parciais', q: 'prova 1, Q3', d: 'Voltar de F(z) para f(k), com raízes diferentes e com raiz repetida.', quest: ['p1q3'], reforco: true }
    ] },
    { u: 'Unidade 2', itens: [
      { id: 'u2-1', n: '5', href: 'lessons/0005-sistemas-lit-em-serie.html', t: 'Sistemas LIT em série', q: 'prova 2, Q1', d: 'Entender a resposta ao impulso e juntar dois blocos em um.', quest: ['p2q1'] },
      { id: 'u2-2', n: '6', href: 'lessons/0006-equacoes-a-diferencas.html', t: 'Equações a diferenças', q: 'preparação para Q2 a Q5', d: 'Calcular a saída passo a passo. É também a conferência de todas as outras.' },
      { id: 'u2-3', n: '7', href: 'lessons/0007-diagrama-de-blocos.html', t: 'Do diagrama para a equação', q: 'prova 2, Q3', d: 'Nomear os fios do delay e escrever a equação entrada-saída.', quest: ['p2q3'], reforco: true },
      { id: 'u2-4', n: '8', href: 'lessons/0008-ed1-resposta-completa.html', t: 'ED1: resposta completa', q: 'prova 2, Q4', d: 'Somar o efeito da condição inicial e o da entrada, inclusive com a mesma base.', quest: ['p2q4'], reforco: true },
      { id: 'u2-5', n: '9', href: 'lessons/0009-ed2-resposta-ao-impulso.html', t: 'ED2: resposta ao impulso', q: 'prova 2, Q2', d: 'Das raízes da equação característica até h(k).', quest: ['p2q2'] },
      { id: 'u2-6', n: '10', href: 'lessons/0010-ed2-resposta-homogenea.html', t: 'ED2: resposta homogênea', q: 'prova 2, Q5', d: 'Usar só as condições iniciais, com raízes iguais.', quest: ['p2q5'] }
    ] },
    { u: 'Revisão', itens: [
      { id: 'u1-f', n: '', href: 'reference/formulario-u1.html', t: 'Formulário da unidade 1', q: 'para consultar e imprimir' },
      { id: 'u2-f', n: '', href: 'reference/formulario-u2.html', t: 'Formulário da unidade 2', q: 'para consultar e imprimir' },
      { id: 'u1-r', n: '', href: 'lessons/0011-resolucao-comentada-u1.html', t: 'Resolução comentada da prova 1', q: 'as 5 questões' },
      { id: 'u2-r', n: '', href: 'lessons/0012-resolucao-comentada-u2.html', t: 'Resolução comentada da prova 2', q: 'as 5 questões' },
      { id: 'l1-r', n: '', href: 'lessons/0016-resolucao-comentada-lista-1.html', t: 'Resolução comentada da lista 1', q: 'as 9 questões do teste 1' },
      { id: 'l2-r', n: '', href: 'lessons/0017-resolucao-comentada-lista-2.html', t: 'Resolução comentada da lista 2', q: 'as 5 questões do teste 2' },
      { id: 'u1-s', n: '', href: 'lessons/0013-simulado-u1.html', t: 'Simulado da unidade 1', q: '5 questões, outros números', sim: 'u1s1' },
      { id: 'u2-s', n: '', href: 'lessons/0014-simulado-u2.html', t: 'Simulado da unidade 2', q: '5 questões, outros números', sim: 'u2s1' },
      { id: 'g-s', n: '', href: 'lessons/0015-simulado-geral.html', t: 'Simulado geral', q: '10 questões, as duas unidades misturadas', sim: 'g1' }
    ] },
    { u: 'Só as contas', itens: [
      { id: 'c-u1', n: '', href: 'lessons/0018-so-as-contas-u1.html', t: 'Unidade 1: só as contas', q: 'prova 1 e lista 1, como escrever na prova' },
      { id: 'c-u2', n: '', href: 'lessons/0019-so-as-contas-u2.html', t: 'Unidade 2: só as contas', q: 'prova 2 e lista 2, como escrever na prova' }
    ] }
  ];

  /* ---- progresso (fica só neste navegador) ---- */
  const CHAVE = 'p4-sinais';
  let mem = {};
  try { mem = JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { mem = {}; }
  mem.q = mem.q || {}; mem.t = mem.t || {};
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(mem)); } catch (e) { /* sem armazenamento */ } };

  const feita = q => !!(mem.q[q] && mem.q[q].ok), nomeQ = q => 'Q' + q.slice(-1);

  /* ---- fórmulas ---- */
  const tex = () => ({ macros: { '\\sen': '\\operatorname{sen}', '\\Z': '\\mathcal{Z}' }, throwOnError: false, strict: 'ignore' });

  /* parte o LaTeX nos \qquad e \quad\Rightarrow que separam equações (fora de chaves) */
  function parte(t) {
    const r = ['']; let f = 0;
    if (/\\begin/.test(t)) return [t];
    for (let i = 0; i < t.length; i++) {
      if (!f && t.startsWith('\\qquad', i)) { r.push(''); i += 5; continue; }
      if (!f && t.startsWith('\\quad\\Rightarrow', i)) { r.push('\\Rightarrow'); i += 15; continue; }
      if (t[i] === '{') f++; else if (t[i] === '}') f--;
      r[r.length - 1] += t[i];
    }
    return r.map(x => x.trim()).filter(Boolean);
  }

  /* Fórmula mais larga que a tela: uma equação por linha; se ainda não couber, letra menor;
     se precisasse de menos de 70%, quebra depois de um sinal. */
  function cabe(d) {
    if (!d.clientWidth || d.dataset.larg === String(d.clientWidth)) return;
    d.dataset.larg = d.clientWidth; d.style.fontSize = ''; d.classList.remove('quebra');
    if (d.scrollWidth <= d.clientWidth) return;
    const orig = d.querySelector('annotation'), ps = orig ? parte(orig.textContent) : [];
    if (ps.length > 1 && g.katex) {
      const c = document.createElement('div');
      c.innerHTML = ps.map(p => g.katex.renderToString(p, { ...tex(), displayMode: true })).join('');
      const novos = [...c.children]; d.replaceWith(...novos); novos.forEach(observa);
      return;
    }
    const pct = Math.floor(98 * d.clientWidth / d.scrollWidth);
    if (pct >= 70) { d.style.fontSize = pct + '%'; return; }
    d.classList.add('quebra');
    if (d.scrollWidth > d.clientWidth) d.style.fontSize = Math.max(70, Math.floor(98 * d.clientWidth / d.scrollWidth)) + '%';
  }
  const olho = g.ResizeObserver && new ResizeObserver(es => requestAnimationFrame(() => es.forEach(e => { if (e.target.isConnected) cabe(e.target); })));
  const observa = d => { if (olho) olho.observe(d); };

  function formulas(el) {
    if (!g.renderMathInElement) return;
    g.renderMathInElement(el, {
      delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], ...tex()
    });
    el.querySelectorAll('.katex-display').forEach(observa);
    // cola a pontuação na fórmula, para a vírgula não cair sozinha na linha de baixo
    el.querySelectorAll('.katex').forEach(k => {
      if (k.closest('.katex-display,.junto')) return;
      const q = k.parentNode.childNodes.length === 1 && k.parentNode.tagName === 'SPAN' && !k.parentNode.className ? k.parentNode : k;
      const t = q.nextSibling, m = t && t.nodeType === 3 && t.data.match(/^[.,;:?!)]+/);
      if (!m) return;
      const base = [...k.querySelectorAll('.katex-html > .katex-base')].pop();
      if (base) { const x = document.createElement('span'); x.className = 'pont'; x.textContent = m[0]; base.append(x); t.data = t.data.slice(m[0].length); return; }
      const s = document.createElement('span'); s.className = 'junto';
      q.before(s); s.append(q, m[0]); t.data = t.data.slice(m[0].length);
    });
  }

  /* Um passo de resolução: f = fórmula geral, fonte = de onde vem, l = letras, c = contas, p = por quê */
  function passo(n, t, o) {
    const linha = (dt, dd) => dd ? `<dt>${dt}</dt><dd>${dd}</dd>` : '';
    const fonte = o.fonte ? ` <span class="fonte">${o.fonte}</span>` : '';
    return `<section class="passo"><h4><b>${n}.</b> ${t}</h4><dl>` +
      linha('Fórmula', o.f ? o.f + fonte : '') + linha('Letras', o.l) + linha('Contas', o.c) +
      `</dl>${o.p ? `<p class="porque">${o.p}</p>` : ''}</section>`;
  }
  const final = h => `<div class="final"><p>${h}</p></div>`;

  /* ---- números digitados: aceita 3,5  3.5  −3  1/2 ---- */
  function num(s) {
    s = String(s).trim().replace(/[−–]/g, '-').replace(/\s/g, '').replace(',', '.');
    const m = s.match(/^([+-]?\d*\.?\d+)\/(\d*\.?\d+)$/);
    if (m) return parseFloat(m[1]) / parseFloat(m[2]);
    return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  const igual = (a, b, tol) => Math.abs(a - b) <= (tol === undefined ? 1e-9 : tol);

  /* ---- menu ---- */
  function menu() {
    const aqui = document.body.dataset.pagina;
    const nav = document.createElement('nav');
    nav.className = 'menu'; nav.id = 'menu'; nav.setAttribute('aria-label', 'Lições');
    let h = `<a class="marca" href="${BASE}index.html">Sinais e Sistemas</a><div class="sub">Curso para a P4, 21/12/2026</div>` +
      `<ul><li><a href="${BASE}index.html"${aqui === 'inicio' ? ' aria-current="page"' : ''}><span class="n"></span><span>Início</span></a></li></ul>`;
    CURSO.forEach(u => {
      h += `<h2>${u.u}</h2>`;
      if (u.espera) { h += `<div class="espera">${u.espera}</div>`; return; }
      h += '<ul>' + u.itens.map(i => {
        const ok = i.quest && i.quest.every(feita);
        return `<li><a href="${BASE}${i.href}"${i.id === aqui ? ' aria-current="page"' : ''}><span class="n">${i.n}</span>` +
          `<span>${i.t}<span class="q">${i.q}</span></span>${ok ? '<span class="ok" title="questão da prova resolvida antes de abrir a resolução">✓</span>' : ''}</a></li>`;
      }).join('') + '</ul>';
    });
    nav.innerHTML = h;
    const velho = document.getElementById('menu');
    if (velho) { velho.innerHTML = h; return; }
    const b = document.createElement('button');
    b.className = 'abre-menu'; b.textContent = 'Menu das lições'; b.setAttribute('aria-controls', 'menu'); b.setAttribute('aria-expanded', 'false');
    b.onclick = e => { e.stopPropagation(); b.setAttribute('aria-expanded', String(nav.classList.toggle('aberto'))); };
    document.addEventListener('click', e => { if (!nav.contains(e.target)) { nav.classList.remove('aberto'); b.setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { nav.classList.remove('aberto'); b.setAttribute('aria-expanded', 'false'); } });
    document.body.prepend(nav, b);
    // anterior e próxima
    const v = document.querySelector('.vizinhas');
    if (v) {
      const todos = CURSO.flatMap(u => u.itens || []), i = todos.findIndex(x => x.id === aqui);
      const a = todos[i - 1], p = todos[i + 1];
      v.innerHTML = (a ? `<a href="${BASE}${a.href}">← ${a.t}</a>` : `<a href="${BASE}index.html">← Início</a>`) + (p ? `<a href="${BASE}${p.href}">${p.t} →</a>` : '');
    }
  }

  /* ---- lista da página inicial ---- */
  function listas() {
    document.querySelectorAll('[data-lista-unidade]').forEach(el => {
      const u = CURSO[+el.dataset.listaUnidade - 1];
      el.innerHTML = '<ul class="lista-l">' + u.itens.map(i => {
        let s = '', c = '';
        if (i.quest) {
          const falta = i.quest.filter(q => !feita(q));
          if (!falta.length) { s = `✓ ${i.quest.map(nomeQ).join(' e ')}`; c = ' ok'; } else s = `${falta.map(nomeQ).join(' e ')}: ${falta.every(q => mem.q[q] && mem.q[q].tentou) ? 'tente de novo' : 'falta fazer'}`;
        } else if (i.sim && mem['nota-' + i.sim]) s = `última nota: ${mem['nota-' + i.sim]}`;
        return `<li><a href="${BASE}${i.href}"><span class="n">${i.n}</span><span class="t">${i.t}</span><span class="s${c}">${s}</span>` +
          `<span class="d">${i.d || i.q}${i.reforco ? ' Treino reforçado.' : ''}</span></a></li>`;
      }).join('') + '</ul>';
    });
  }

  /* ---- pergunta curta: <div class="mini" data-r="4" data-ok="..." data-no="...">enunciado</div> ---- */
  function minis() {
    document.querySelectorAll('.mini[data-r]').forEach(el => {
      const r = num(el.dataset.r), tol = el.dataset.tol ? +el.dataset.tol : undefined;
      const enun = el.innerHTML;
      el.innerHTML = `<span>${enun}</span><span class="par"><input type="text" inputmode="text" aria-label="sua resposta"><button type="button">Conferir</button></span><span class="ret" aria-live="polite"></span>`;
      const inp = el.querySelector('input'), ret = el.querySelector('.ret');
      const ver = () => {
        const x = num(inp.value);
        if (isNaN(x)) { ret.className = 'ret ruim'; ret.textContent = 'Digite um número, por exemplo -3 ou 1/2.'; return; }
        const ok = igual(x, r, tol);
        inp.className = ok ? 'bom' : 'ruim'; ret.className = 'ret ' + (ok ? 'bom' : 'ruim');
        ret.innerHTML = ok ? 'Certo. ' + (el.dataset.ok || '') : 'Ainda não. ' + (el.dataset.no || 'Refaça a conta com calma.');
        formulas(ret);
      };
      el.querySelector('button').onclick = ver;
      inp.onkeydown = e => { if (e.key === 'Enter') ver(); };
    });
  }

  /* ---- questões ---- */
  const QUESTOES = {};
  function alternativas(nome, q) {
    return '<ul class="alts">' + Object.keys(q.alts).map(l =>
      `<li data-l="${l}"><label><input type="radio" name="${nome}" value="${l}"><span class="l">${l})</span><span>${q.alts[l]}</span></label></li>`).join('') + '</ul>';
  }
  function questao(el) {
    const id = el.dataset.questao, q = QUESTOES[id];
    if (!q) return;
    const reg = mem.q[id] = mem.q[id] || {};
    let viu = false, nd = 0;
    el.classList.add('questao'); el.id = el.id || id;
    el.innerHTML = `<h3>${q.titulo}</h3><div>${q.enunciado}</div>${alternativas(id, q)}<ol class="dicas" hidden></ol>` +
      '<div class="acoes"><button type="button" class="forte" data-a="conf" disabled>Confirmar</button><button type="button" data-a="dica">Pedir uma dica</button>' +
      '<button type="button" data-a="res">Ver a resolução</button></div><div class="retorno" aria-live="polite"></div>';
    const bt = a => el.querySelector(`[data-a=${a}]`), ret = el.querySelector('.retorno'), dicas = el.querySelector('.dicas');
    const li = l => el.querySelector(`li[data-l=${l}]`);
    const libera = () => { bt('res').disabled = !reg.tentou; bt('res').title = reg.tentou ? '' : 'Tente uma vez primeiro'; };
    libera();
    if (reg.tentou) ret.innerHTML = '<p>Você já tentou esta questão, então a resolução está liberada. Vale resolver de novo no papel antes de abrir.</p>';
    el.querySelectorAll('input').forEach(i => i.onchange = () => {
      bt('conf').disabled = false;
      el.querySelectorAll('li').forEach(x => x.classList.remove('errada', 'certa'));
    });
    bt('conf').onclick = () => {
      const l = el.querySelector('input:checked').value, ok = l === q.certa;
      reg.tentou = true; if (ok && !viu) reg.ok = true; salvar(); libera(); menu();
      el.querySelectorAll('li').forEach(x => x.classList.remove('errada', 'certa'));
      li(l).classList.add(ok ? 'certa' : 'errada');
      ret.className = 'retorno ' + (ok ? 'bom' : 'ruim');
      ret.innerHTML = ok ? `<p><strong>Certo: ${l}.</strong> Compare suas contas com a resolução.</p>` : `<p><strong>Não é a ${l}.</strong> ${(q.fb && q.fb[l]) || ''} Tente outra vez ou abra a resolução.</p>`;
      formulas(ret);
    };
    bt('dica').onclick = () => {
      dicas.hidden = false;
      const d = document.createElement('li'); d.innerHTML = q.dicas[nd++]; dicas.append(d); formulas(d);
      if (nd >= q.dicas.length) { bt('dica').disabled = true; bt('dica').textContent = 'Sem mais dicas'; }
    };
    bt('res').onclick = () => {
      if (el.querySelector('.resolucao')) return;
      viu = true;
      const r = document.createElement('div'); r.className = 'resolucao';
      r.innerHTML = `<h3>Resolução</h3>${q.resolucao}`; el.append(r); if (g.Figuras) g.Figuras.pinta(r); formulas(r);
      li(q.certa).classList.add('certa'); bt('res').disabled = true;
    };
  }

  /* ---- simulado ---- */
  function simulado(el) {
    const ids = el.dataset.simulado.split(','), ch = 'sim-' + ids[0];
    const est = mem[ch] = mem[ch] || { r: {} };
    let ini = Date.now(), fim = false;
    const tempo = () => { const s = Math.floor((Date.now() - ini) / 1000); return `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`; };
    el.innerHTML = '<div class="barra"><span data-b="t"></span><span data-b="r"></span></div><div data-b="nota"></div>' +
      ids.map((id, i) => `<div class="questao" id="${id}"><h3>Questão ${i + 1}</h3><div>${QUESTOES[id].enunciado}</div>${alternativas(id, QUESTOES[id])}</div>`).join('') +
      '<div class="acoes"><button type="button" class="forte" data-b="fim">Entregar e corrigir</button><button type="button" data-b="zera">Recomeçar do zero</button></div><p data-b="aviso" aria-live="polite"></p>';
    const b = n => el.querySelector(`[data-b=${n}]`);
    const conta = () => { b('r').textContent = `${ids.filter(i => est.r[i]).length} de ${ids.length} respondidas`; };
    ids.forEach(id => {
      const qe = el.querySelector('#' + id);
      qe.querySelectorAll('input').forEach(i => {
        if (est.r[id] === i.value) i.checked = true;
        i.onchange = () => { est.r[id] = i.value; salvar(); conta(); };
      });
    });
    conta();
    const rel = () => { if (!fim) b('t').textContent = 'Tempo: ' + tempo(); };
    rel(); const tick = setInterval(rel, 1000);
    b('zera').onclick = () => { delete mem[ch]; salvar(); clearInterval(tick); simulado(el); if (g.Figuras) g.Figuras.pinta(el); formulas(el); el.scrollIntoView(); };
    b('fim').onclick = () => {
      const falta = ids.filter(i => !est.r[i]);
      if (falta.length && !b('fim').dataset.certeza) {
        b('fim').dataset.certeza = '1'; b('aviso').textContent = `Faltam ${falta.length} sem resposta. Clique de novo para entregar assim mesmo.`; return;
      }
      fim = true; b('fim').disabled = true; b('aviso').textContent = '';
      let pts = 0;
      ids.forEach(id => {
        const q = QUESTOES[id], qe = el.querySelector('#' + id), r = est.r[id], ok = r === q.certa;
        if (ok) pts++;
        qe.querySelectorAll('input').forEach(i => { i.disabled = true; });
        if (r) qe.querySelector(`li[data-l=${r}]`).classList.add(ok ? 'certa' : 'errada');
        qe.querySelector(`li[data-l=${q.certa}]`).classList.add('certa');
        const d = document.createElement('div');
        d.className = 'resolucao';
        d.innerHTML = `<p class="retorno ${ok ? 'bom' : 'ruim'}"><strong>${ok ? 'Acertou.' : r ? `Você marcou ${r}; a certa é ${q.certa}.` : `Em branco; a certa é ${q.certa}.`}</strong> ${!ok && r && q.fb && q.fb[r] ? q.fb[r] : ''}</p>` +
          (ok ? '' : `<p>Para rever: <a href="${BASE}${q.licao[0]}">${q.licao[1]}</a>.</p>`) + `<h3>Resolução</h3>${q.resolucao}`;
        qe.append(d); if (g.Figuras) g.Figuras.pinta(d); formulas(d);
      });
      b('nota').innerHTML = `<p class="nota-final">${pts} de ${ids.length}</p><p>Tempo: ${tempo()}. ${pts === ids.length ? 'Todas certas.' : 'Cada questão abaixo tem a resolução completa e a lição para rever.'}</p>`;
      b('t').textContent = 'Entregue em ' + tempo(); b('t').parentNode.style.position = 'static';
      mem['nota-' + ids[0]] = `${pts} de ${ids.length}`; salvar();
      el.scrollIntoView();
    };
  }

  /* ---- só as contas: <div data-contas="p1q1"></div>, dados em assets/so-contas.js ---- */
  const CONTAS = {};
  const RES = { p1: 'lessons/0011-resolucao-comentada-u1.html', p2: 'lessons/0012-resolucao-comentada-u2.html', t1: 'lessons/0016-resolucao-comentada-lista-1.html', t2: 'lessons/0017-resolucao-comentada-lista-2.html' };
  function contas(el) {
    const id = el.dataset.contas, c = CONTAS[id];
    if (!c) return;
    el.classList.add('contas'); el.id = el.id || 'c-' + id;
    el.innerHTML = `<details><summary><span class="ct">${c.t}</span><span class="cd">${c.dado}</span></summary><div class="folha">` +
      c.linhas.map((l, j) => (j === c.linhas.length - 1 ? `<div class="caixa">\\[${l}\\]</div>` : `\\[${l}\\]`)).join('') + (c.conf ? `<p class="conf">Conferência: ${c.conf}</p>` : '') + (c.obs ? `<p class="obs">${c.obs}</p>` : '') +
      `<p class="ver"><a href="${BASE}${RES[id.slice(0, 2)]}#${id}">Resolução comentada desta questão</a></p></div></details>`;
  }
  function todasContas(b) {
    const ds = () => [...document.querySelectorAll('.contas details')];
    const rot = () => { b.textContent = ds().every(d => d.open) ? 'Fechar todas' : 'Abrir todas'; };
    b.onclick = () => { const abre = !ds().every(d => d.open); ds().forEach(d => { d.open = abre; }); rot(); };
    document.addEventListener('toggle', rot, true); rot();
  }

  g.Curso = { passo, final, num, igual, formulas, QUESTOES, CONTAS, mem, salvar, BASE };
  document.addEventListener('DOMContentLoaded', () => {
    menu(); listas(); minis();
    // exemplo resolvido: <div data-res='["resConv",[2,1],0,[1,3],1,0]'></div>
    document.querySelectorAll('[data-res]').forEach(el => { const [fn, ...a] = JSON.parse(el.dataset.res); el.innerHTML = g.Resolve[fn](...a); });
    document.querySelectorAll('[data-questao]').forEach(questao);
    document.querySelectorAll('[data-simulado]').forEach(simulado);
    document.querySelectorAll('[data-contas]').forEach(contas);
    document.querySelectorAll('[data-contas-todas]').forEach(todasContas);
    g.addEventListener('beforeprint', () => document.querySelectorAll('.contas details').forEach(d => { d.open = true; }));
    if (g.Figuras) g.Figuras.iniciar();
    if (g.Treinos) g.Treinos.iniciar();
    formulas(document.body);
  });
})(window);
