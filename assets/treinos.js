/* Motor dos treinos com números sorteados. Cada unidade registra os seus tipos em treinos-uN.js.
   Na página: <div data-treino="nome"></div> */
(function (g) {
  'use strict';
  const C = g.Curso, TIPOS = {}, META = 3;

  const R = {
    int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
    de: v => v[Math.floor(Math.random() * v.length)],
    naoZero: (a, b) => { let x = 0; while (!x) x = R.int(a, b); return x; },
    embaralha: v => { const w = v.slice(); for (let k = w.length - 1; k > 0; k--) { const j = R.int(0, k); [w[k], w[j]] = [w[j], w[k]]; } return w; }
  };

  /* tipo = { niveis: ['nome', ...], gerar(nivel, R) -> { enun, campos, corrigir(el) -> {ok, msg}, res() } } */
  function montar(el) {
    const nome = el.dataset.treino, tipo = TIPOS[nome];
    if (!tipo) return;
    el.classList.add('treino');
    const mem = C.mem.t[nome] = C.mem.t[nome] || {};
    let niv = +(el.dataset.nivel || 0), seq = 0, q, acabou, errou, viu;
    el.innerHTML = '<div class="topo"><span data-t="niv"></span><span class="seq" data-t="seq" aria-live="polite"></span></div><div data-t="corpo"></div>' +
      '<div class="acoes"><button type="button" class="forte" data-t="conf">Conferir</button><button type="button" data-t="res">Ver a resolução</button><button type="button" data-t="nova">Nova questão</button></div><div class="retorno" data-t="ret" aria-live="polite"></div><div data-t="sol"></div>';
    const t = n => el.querySelector(`[data-t=${n}]`);
    const topo = () => {
      t('niv').innerHTML = tipo.niveis.map((x, k) => `<button type="button" data-k="${k}" aria-pressed="${k === niv}">${x}${mem[k] ? ' ✓' : ''}</button>`).join(' ');
      t('niv').querySelectorAll('button').forEach(b => { b.onclick = () => { niv = +b.dataset.k; seq = 0; nova(); }; });
      t('seq').innerHTML = seq >= META ? `<b>${seq} certas seguidas. Nível vencido.</b>` : `${seq} de ${META} certas seguidas`;
    };
    function nova() {
      q = tipo.gerar(niv, R); acabou = errou = viu = false;
      t('corpo').innerHTML = `<div>${q.enun}</div>${q.campos}`;
      t('ret').innerHTML = ''; t('sol').innerHTML = ''; t('conf').disabled = false; t('res').disabled = true; t('res').title = 'Tente uma vez primeiro';
      if (q.ligar) q.ligar(t('corpo'));
      t('corpo').querySelectorAll('input[type=text]').forEach(i => { i.onkeydown = e => { if (e.key === 'Enter' && !t('conf').disabled) t('conf').click(); }; i.oninput = () => i.classList.remove('bom', 'ruim'); });
      C.formulas(t('corpo')); topo();
    }
    t('nova').onclick = () => { if (!acabou && errou) seq = 0; nova(); };
    t('conf').onclick = () => {
      const r = q.corrigir(t('corpo'));
      t('ret').className = 'retorno ' + (r.ok ? 'bom' : 'ruim');
      if (r.falta) { t('ret').innerHTML = `<p>${r.msg}</p>`; return; }
      t('res').disabled = false; t('res').title = '';
      if (r.ok) {
        acabou = true; t('conf').disabled = true;
        if (!errou && !viu) { seq++; if (seq >= META) { mem[niv] = 1; C.salvar(); } }
        t('ret').innerHTML = `<p><strong>Certo.</strong> ${errou || viu ? 'Como não foi na primeira tentativa, esta não entra na sequência.' : ''} ${r.msg || ''}</p>`;
      } else { errou = true; seq = 0; t('ret').innerHTML = `<p><strong>Ainda não.</strong> ${r.msg || ''}</p>`; }
      C.formulas(t('ret')); topo();
    };
    t('res').onclick = () => { viu = true; t('sol').innerHTML = `<div class="resolucao"><h3>Resolução</h3>${q.res()}</div>`; C.formulas(t('sol')); t('res').disabled = true; };
    nova();
  }

  /* campos numéricos: [{id, rot, r, tol, dica(x)}]; marca cada um e devolve a primeira mensagem */
  const campo = (id, rot) => `<label><span>${rot}</span><input type="text" data-c="${id}" aria-label="${String(rot).replace(/<[^>]+>|\\[()]/g, '')}"></label>`;
  function corrigeCampos(el, cs) {
    const vs = cs.map(c => { const inp = el.querySelector(`[data-c="${c.id}"]`); return { c, inp, x: C.num(inp.value) }; });
    if (vs.some(v => isNaN(v.x))) return { ok: false, falta: true, msg: 'Preencha todos os campos com números (aceita -3, 2.5 ou 1/2).' };
    let msg = '';
    vs.forEach(v => {
      const ok = C.igual(v.x, v.c.r, v.c.tol);
      v.inp.className = ok ? 'bom' : 'ruim';
      if (!ok && !msg) msg = (v.c.dica && v.c.dica(v.x)) || `Confira ${v.c.nome || 'o campo em vermelho'}.`;
    });
    return { ok: !msg, msg };
  }
  /* múltipla escolha sorteada: lista de {h, certa, porque} */
  function escolha(lista) {
    const ls = 'ABCDE';
    return {
      campos: '<ul class="alts">' + lista.map((a, k) => `<li><label><input type="radio" name="tr${Math.random()}" value="${k}"><span class="l">${ls[k]})</span><span>${a.h}</span></label></li>`).join('') + '</ul>',
      ligar(el) { const r = el.querySelectorAll('input'); r.forEach(i => { i.name = 'tr'; i.onchange = () => el.querySelectorAll('li').forEach(l => { l.className = ''; }); }); },
      corrigir(el) {
        const m = el.querySelector('input:checked');
        if (!m) return { ok: false, falta: true, msg: 'Escolha uma alternativa.' };
        const a = lista[+m.value];
        m.closest('li').className = a.certa ? 'certa' : 'errada';
        return { ok: !!a.certa, msg: a.porque || '' };
      }
    };
  }

  g.Treinos = { TIPOS, R, campo, corrigeCampos, escolha, iniciar() { document.querySelectorAll('[data-treino]').forEach(montar); } };
})(typeof window !== 'undefined' ? window : globalThis);
