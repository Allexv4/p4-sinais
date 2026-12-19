/* Menu, fórmulas (KaTeX), perguntas curtas, questões de múltipla escolha e simulado.
   Para acrescentar uma unidade: inclua os itens em CURSO e crie assets/questoes-uN.js. */
(function (g) {
  'use strict';
  const BASE = (document.currentScript && document.currentScript.src || '').replace(/assets\/curso\.js.*$/, '');

  const CURSO = [
    { u: 'Unidade 1', itens: [
      { id: 'u1-1', n: '1', href: 'lessons/0001-sinal-impulso-e-vetor.html', t: 'Impulsos e vetor', q: 'prova Q5', d: 'Escrever uma soma de impulsos como vetor, com o negrito no lugar certo.', quest: 'p1q5', reforco: true },
      { id: 'u1-2', n: '2', href: 'lessons/0002-convolucao-de-vetores.html', t: 'Convolução de vetores', q: 'prova Q2', d: 'Calcular (u ∗ h)(k) em um ponto, com a origem em qualquer posição.', quest: 'p1q2', reforco: true },
      { id: 'u1-3', n: '3', href: 'lessons/0003-convolucao-de-exponenciais.html', t: 'Convolução de exponenciais', q: 'prova Q1', d: 'Convolver aᵏ com aᵏ e saber quando vale a fórmula pronta.', quest: 'p1q1' },
      { id: 'u1-4', n: '4', href: 'lessons/0004-transformada-z-pela-tabela.html', t: 'Transformada Z pela tabela', q: 'prova Q4', d: 'Entender F(z) e usar as linhas do seno e do cosseno.', quest: 'p1q4' },
      { id: 'u1-5', n: '5', href: 'lessons/0005-z-inversa-fracoes-parciais.html', t: 'Z inversa: frações parciais', q: 'preparação para a Q3', d: 'Separar F(z)/z em frações simples e voltar para f(k).' },
      { id: 'u1-6', n: '6', href: 'lessons/0006-z-inversa-raiz-repetida.html', t: 'Z inversa: raiz repetida', q: 'prova Q3', d: 'Calcular B0 e B1 com a derivada e conferir a resposta.', quest: 'p1q3', reforco: true },
      { id: 'u1-f', n: '', href: 'reference/formulario-u1.html', t: 'Formulário', q: 'para consultar e imprimir' },
      { id: 'u1-r', n: '', href: 'lessons/0007-resolucao-comentada-u1.html', t: 'Resolução comentada', q: 'as 5 questões da P1' },
      { id: 'u1-s', n: '', href: 'lessons/0008-simulado-u1.html', t: 'Simulado', q: '5 questões, outros números' }
    ] },
    { u: 'Unidade 2', espera: 'Ainda não criada. Peça quando terminar a unidade 1.' },
    { u: 'Unidade 3', espera: 'Ainda não criada.' }
  ];

  /* ---- progresso (fica só neste navegador) ---- */
  const CHAVE = 'p4-sinais';
  let mem = {};
  try { mem = JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) { mem = {}; }
  mem.q = mem.q || {}; mem.t = mem.t || {};
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(mem)); } catch (e) { /* sem armazenamento */ } };

  /* ---- fórmulas ---- */
  function formulas(el) {
    if (!g.renderMathInElement) return;
    g.renderMathInElement(el, {
      delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
      macros: { '\\sen': '\\operatorname{sen}', '\\Z': '\\mathcal{Z}' }, throwOnError: false, strict: 'ignore'
    });
    // cola a pontuação na fórmula, para a vírgula não cair sozinha na linha de baixo
    el.querySelectorAll('.katex').forEach(k => {
      if (k.closest('.katex-display,.junto')) return;
      const q = k.parentNode.childNodes.length === 1 && k.parentNode.tagName === 'SPAN' && !k.parentNode.className ? k.parentNode : k;
      const t = q.nextSibling, m = t && t.nodeType === 3 && t.data.match(/^[.,;:?!)]+/);
      if (!m) return;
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
        const ok = i.quest && mem.q[i.quest] && mem.q[i.quest].ok;
        return `<li><a href="${BASE}${i.href}"${i.id === aqui ? ' aria-current="page"' : ''}><span class="n">${i.n}</span>` +
          `<span>${i.t}<span class="q">${i.q}</span></span>${ok ? '<span class="ok" title="questão da prova resolvida sem ver a resolução">✓</span>' : ''}</a></li>`;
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
          const r = mem.q[i.quest];
          if (r && r.ok) { s = `✓ ${i.q} resolvida`; c = ' ok'; } else s = r && r.tentou ? `${i.q}: tente de novo` : `${i.q}: falta fazer`;
        }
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
      el.innerHTML = `<span>${enun}</span><input type="text" inputmode="text" aria-label="sua resposta"><button type="button">Conferir</button><span class="ret" aria-live="polite"></span>`;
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
      r.innerHTML = `<h3>Resolução</h3>${q.resolucao}`; el.append(r); formulas(r);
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
    b('zera').onclick = () => { delete mem[ch]; salvar(); clearInterval(tick); simulado(el); formulas(el); el.scrollIntoView(); };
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
        qe.append(d); formulas(d);
      });
      b('nota').innerHTML = `<p class="nota-final">${pts} de ${ids.length}</p><p>Tempo: ${tempo()}. ${pts === ids.length ? 'Todas certas.' : 'Cada questão abaixo tem a resolução completa e a lição para rever.'}</p>`;
      b('t').textContent = 'Entregue em ' + tempo(); b('t').parentNode.style.position = 'static';
      mem['nota-' + ids[0]] = `${pts} de ${ids.length}`; salvar();
      el.scrollIntoView();
    };
  }

  g.Curso = { passo, final, num, igual, formulas, QUESTOES, mem, salvar, BASE };
  document.addEventListener('DOMContentLoaded', () => {
    menu(); listas(); minis();
    // exemplo resolvido: <div data-res='["resConv",[2,1],0,[1,3],1,0]'></div>
    document.querySelectorAll('[data-res]').forEach(el => { const [fn, ...a] = JSON.parse(el.dataset.res); el.innerHTML = g.Resolve[fn](...a); });
    document.querySelectorAll('[data-questao]').forEach(questao);
    document.querySelectorAll('[data-simulado]').forEach(simulado);
    if (g.Figuras) g.Figuras.iniciar();
    if (g.Treinos) g.Treinos.iniciar();
    formulas(document.body);
  });
})(window);
