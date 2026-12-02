/* Charles do Bronx · v1 · "a faixa" */
(function () {
  'use strict';
  var doc = document.documentElement, body = document.body;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var lento = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1.8 : 1;

  /* ---------- texto que embaralha até virar a palavra ---------- */
  var LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', DIG = '0123456789';
  function embaralha(el, final, dur) {
    final = final || el.getAttribute('data-final') || el.textContent;
    dur = (dur || 700) * lento;
    if (!el.getAttribute('aria-label') && !el.closest('[aria-hidden="true"]')) el.setAttribute('aria-label', final);
    var t0 = performance.now();
    function passo(t) {
      var k = Math.min(1, (t - t0) / dur), out = '';
      for (var i = 0; i < final.length; i++) {
        var ch = final[i];
        if (i / final.length < k || !/[A-Za-zÀ-ú0-9]/.test(ch)) { out += ch; continue; }
        if (/[0-9]/.test(ch)) out += DIG[(Math.random() * 10) | 0];
        else { var r = LET[(Math.random() * 26) | 0]; out += ch === ch.toLowerCase() ? r.toLowerCase() : r; }
      }
      el.textContent = out;
      if (k < 1) requestAnimationFrame(passo); else el.textContent = final;
    }
    requestAnimationFrame(passo);
  }

  /* ---------- contador ---------- */
  function conta(el, ate, dur, fmt) {
    dur = (dur || 1200) * lento;
    var t0 = performance.now();
    function passo(t) {
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt ? fmt(ate * e) : Math.round(ate * e);
      if (k < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  /* ---------- INTRO: a faixa ganha as 17 finalizações ---------- */
  var intro = $('#intro'), terminou = false;
  function montaTopo() {
    doc.classList.add('entrou');
    doc.classList.remove('travado');
    embaralha($('.hr-rot'), null, 900);
    $$('.hr-bronx .scr').forEach(function (b) { embaralha(b, null, 1000); });
    setTimeout(function () {
      $$('.hero-nums [data-conta]').forEach(function (b, i) {
        setTimeout(function () { conta(b, +b.getAttribute('data-conta'), 1100); }, i * 90);
      });
    }, 700);
  }
  function abreIntro(rapido) {
    if (terminou) return; terminou = true;
    intro.classList.add('faixa-vem');
    var fx = $('#in-faixa'); fx.style.transition = 'none'; fx.style.transform = ''; var r = fx.getBoundingClientRect(); void fx.offsetWidth;
    var h = parseFloat(getComputedStyle(doc).getPropertyValue('--faixa-h')) || 46;
    var dy = h / 2 - (r.top + r.height / 2);
    var sx = window.innerWidth / r.width, sy = h / r.height;
    var dx = window.innerWidth / 2 - (r.left + r.width / 2);
    var d = rapido ? 0.45 : 0.85;
    fx.style.transition = 'transform ' + d + 's cubic-bezier(.7,0,.2,1)';
    fx.style.transform = 'translateX(-50%) translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')';
    $$('.in-metade').forEach(function (m) { m.style.transitionDuration = d + 's'; });
    intro.classList.add('abre');
    setTimeout(function () {
      montaTopo();
      setTimeout(function () { intro.style.display = 'none'; }, 60);
    }, d * 1000 - 60);
  }
  function rodaIntro() {
    if (!intro || getComputedStyle(intro).display === 'none') { montaTopo(); return; }
    doc.classList.add('travado');
    var q = (location.search.match(/intro=(\w+)/) || [])[1];
    var v = ['entrada', 'nocaute', 'no'].indexOf(q) > -1 ? q : 'entrada';
    intro.setAttribute('data-v', v);
    var palco = $('#in-palco'), ondas = $$('.in-ondas i'), flashI = $('#in-flash'), nOnda = 0;
    var T = function (fn, ms) { setTimeout(function () { if (!terminou) fn(); }, ms * lento); };
    var cl = function (c) { intro.classList.add(c); };
    function batida(forte) {
      intro.classList.remove('treme'); void intro.offsetWidth; intro.classList.add('treme');
      var o = ondas[nOnda++ % 3]; o.classList.remove('vai'); void o.offsetWidth; o.classList.add('vai');
      flashI.classList.remove('vai', 'leve'); void flashI.offsetWidth; flashI.classList.add(forte ? 'vai' : 'leve');
    }
    var pular = function () { if (terminou) return; doc.classList.remove('acordando', 'ent', 'ent-1', 'ent-2', 'ent-3'); abreIntro(true); };
    ['click', 'keydown', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, pular, { once: true, passive: true }); });
    var rot = $('.iv-' + v + ' .in-rot');
    var pronto = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([pronto, new Promise(function (res) { setTimeout(res, 1200); })]).then(function () {
      if (terminou) return;
      embaralha(rot, rot.textContent, 500);
      if (v === 'entrada') {
        doc.classList.add('ent');
        T(function () { doc.classList.add('ent-1'); }, 250);
        T(function () { cl('en-varre'); }, 1000);
        T(function () { doc.classList.add('ent-2'); cl('en-acende'); flashI.classList.add('leve'); }, 1550);
        T(function () { doc.classList.add('ent-3'); batida(false); }, 2050);
        T(function () {
          terminou = true; cl('en-fim'); montaTopo();
          setTimeout(function () { intro.style.display = 'none'; doc.classList.remove('ent', 'ent-1', 'ent-2', 'ent-3'); }, 520);
        }, 2600);
      } else if (v === 'nocaute') {
        var g = $$('.nc-golpe'), lin = $('.nc-linhas'), ap = $('#in-apaga');
        var soco = function (k, forte) {
          g.forEach(function (x, idx) { if (idx < k) { x.classList.remove('vai'); x.classList.add('sai'); } });
          g[k].classList.add('vai');
          lin.classList.remove('vai'); void lin.offsetWidth; lin.classList.add('vai');
          batida(forte);
        };
        T(function () { soco(0); }, 350);
        T(function () { soco(1); }, 800);
        T(function () { soco(2, true); }, 1300);
        /* nocaute: a visão fecha até apagar */
        T(function () {
          var r = 140, t0 = performance.now();
          (function fecha(t) {
            var k = Math.min(1, (t - t0) / 420); r = 140 - k * 150;
            ap.style.setProperty('--r', r + '%');
            if (k < 1 && !terminou) requestAnimationFrame(fecha);
          })(t0);
        }, 2150);
        T(function () { doc.classList.add('acordando'); cl('faixa-vem'); }, 2700);
        T(function () { ap.style.opacity = '0'; abreIntro(false); setTimeout(function () { doc.classList.remove('acordando'); }, 120); }, 2950);
      } else {
        T(function () { cl('no-entra'); }, 150);
        T(function () { cl('no-puxa'); batida(false); }, 780);
        T(function () { intro.classList.remove('no-puxa'); cl('no-firma'); }, 900);
        T(function () { batida(true); }, 1000);
        T(function () { cl('no-escreve'); }, 1150);
        T(function () { cl('no-sobe'); cl('faixa-vem'); }, 2350);
        T(function () { abreIntro(false); }, 2600);
      }
    });
  }

  /* ---------- topo em camadas: nome atrás, faixa no meio, Charles na frente ---------- */
  var hero = $('#topo'), camadas = $$('.hr-camada'), luzEl = $('#hr-luz');
  if (hero) {
    var mx = 0, my = 0, tx = 0, ty = 0, parado = -9999, ang = 0, temMouse = window.matchMedia('(hover:hover)').matches;
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5; parado = performance.now();
    });
    (function anda(t) {
      if (!temMouse || t - parado > 2000) { ang += 0.004 / lento; tx = Math.cos(ang) * 0.28; ty = Math.sin(ang * 1.4) * 0.16; }
      mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
      if (hero.getBoundingClientRect().bottom > 0) {
        var W = window.innerWidth, H = window.innerHeight;
        camadas.forEach(function (c) {
          var k = +c.getAttribute('data-prof');
          c.style.setProperty('--dx', (mx * W * k).toFixed(1) + 'px');
          c.style.setProperty('--dy', (my * H * k).toFixed(1) + 'px');
        });
        luzEl.style.setProperty('--lx', ((mx + 0.5) * 100).toFixed(1) + '%');
        luzEl.style.setProperty('--ly', ((my + 0.5) * 100).toFixed(1) + '%');
      }
      requestAnimationFrame(anda);
    })(0);
  }

  /* ---------- entradas ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; el.classList.add('on'); io.unobserve(el);
      if (el.classList.contains('scr')) embaralha(el);
      if (el.matches('.virada')) conta($('.vir-num b'), 11, 1300);
      if (el.id === 'controle') conta($('#ctl-num'), 20 * 60 + 49, 2200, function (v) { v = Math.round(v); var m = Math.floor(v / 60), s = v % 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; });
      if (el.id === 'faixa-branca') setTimeout(function () { $('#preta-rect').setAttribute('width', '1200'); }, 300);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -4% 0px' });
  $$('.rev, .tarja, .puxa, .or-tit, #faixa-branca, #controle, #juizes, .virada, .dificeis .scr, .fita').forEach(function (el) { io.observe(el); });
  /* palavras da origem, uma a uma */
  $$('.or-tit .pal').forEach(function (p, i) { p.style.transitionDelay = (i * 0.09 * lento) + 's'; });
  $$('.or-linhas .rev').forEach(function (p, i) { p.style.transitionDelay = (0.2 + i * 0.12) + 's'; });

  /* ---------- rolagem: relógio, balança, ouro, listras ---------- */
  var relT = $('#relogio'), balT = $('#balanca'), juizes = $('#juizes');
  var relTempo = $('#rel-tempo'), relRound = $('#rel-round'), f1 = $('#rel-f1'), f2 = $('#rel-f2');
  var visor = $('#visor'), balSec = $('#luta-5');
  var graus = $$('.fx-graus i'), secGrau = $$('[data-grau]'), caps = $$('[data-cap]'), agora = $('#fx-agora');
  var flash = document.createElement('div'); flash.className = 'flash'; body.appendChild(flash);
  var telas = $$('.tela-foto').map(function (f) { return f.querySelector('img'); }).map(function (i) { return { getBoundingClientRect: function () { return i.parentNode.closest('.tela-foto').getBoundingClientRect(); }, firstElementChild: i }; });
  var faseAtual = 'pb', visitados = {}, ultimoCap = '', ultN = 0, dicaVista = false;
  function prog(el) {
    var r = el.getBoundingClientRect(), tot = r.height - window.innerHeight;
    return Math.max(0, Math.min(1, -r.top / (tot || 1)));
  }
  function fmt(s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + ((s % 60) < 10 ? '0' : '') + (s % 60); }
  function rolar() {
    var vh = window.innerHeight;
    /* relógio do UFC 262 */
    var p = prog(relT); relT.style.setProperty('--p', p.toFixed(3));
    if (p < 0.42) { relRound.textContent = 'Round 1'; relTempo.textContent = fmt(p / 0.42 * 300); f1.classList.toggle('on', p > 0.06); f2.classList.remove('on'); }
    else { relRound.textContent = 'Round 2'; relTempo.textContent = fmt(Math.min(19, (p - 0.42) / 0.4 * 19)); f1.classList.remove('on'); f2.classList.add('on'); }
    /* balança do UFC 274 */
    var q = prog(balT), peso = 154 + Math.min(1, q / 0.72) * 1.5;
    visor.textContent = peso.toFixed(1).replace('.', ',');
    $('#t1').classList.toggle('on', q > 0.12); $('#t2').classList.toggle('on', q > 0.38); $('#t3').classList.toggle('on', q > 0.62);
    var passou = q >= 0.72;
    if (passou !== balSec.classList.contains('passou')) { balSec.classList.toggle('passou', passou); visor.parentNode.classList.toggle('passou', passou); }
    /* fase do ouro */
    var fase = 'pb';
    if (p >= 0.82 || relT.getBoundingClientRect().bottom < 0) fase = 'ouro';
    if (passou || balT.getBoundingClientRect().bottom < 0) fase = 'seco';
    if (juizes.getBoundingClientRect().top < vh * 0.75) fase = 'volta';
    if (fase !== faseAtual) {
      body.classList.remove('f-' + faseAtual); body.classList.add('f-' + fase);
      if ((fase === 'ouro' && faseAtual === 'pb') || fase === 'volta') { flash.classList.remove('on'); void flash.offsetWidth; flash.classList.add('on'); }
      faseAtual = fase;
    }
    /* fotos de tela cheia andam um pouco mais devagar que a página */
    telas.forEach(function (t) {
      var r = t.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) t.firstElementChild.style.setProperty('--py', ((r.top + r.height / 2 - vh / 2) * -0.08).toFixed(1) + 'px');
    });
    /* listras da faixa */
    secGrau.forEach(function (s, i) {
      var on = s.getBoundingClientRect().top < vh * 0.6;
      graus[i].classList.toggle('on', on);
      if (on) visitados[i] = 1;
    });
    var nVis = graus.filter(function (g) { return g.classList.contains('on'); }).length;
    if (nVis !== ultN) {
      $('#fx-cont').textContent = nVis;
      if (ultN === 0 && nVis === 1 && !dicaVista) { dicaVista = true; doc.classList.add('dica'); setTimeout(function () { doc.classList.remove('dica'); }, 3800); }
      ultN = nVis;
    }
    if (Object.keys(visitados).length === 7) destrava();
    /* capítulo atual na faixa */
    var cap = 'Guarujá';
    caps.forEach(function (c) { if (c.getBoundingClientRect().top < vh * 0.4) cap = c.getAttribute('data-cap'); });
    if (window.scrollY < vh * 0.5) cap = 'Vicente de Carvalho · Guarujá';
    if (cap !== ultimoCap) { ultimoCap = cap; embaralha(agora, cap, 450); }
  }
  graus[5].classList.add('perda');
  var pedido = false;
  function agenda() { if (!pedido) { pedido = true; requestAnimationFrame(function () { pedido = false; rolar(); }); } }
  window.addEventListener('scroll', agenda, { passive: true });
  window.addEventListener('resize', agenda);

  /* ---------- a parede das 17: cartas que viram ---------- */
  var SUBS = [
    ['Darren Elkins', 'Chave de braço triangular', 'braco', 2010, 'UFC Live 2', 'R1', '0:41'],
    ['Efraín Escudero', 'Mata-leão', 'ml', 2010, 'UFC Austin', 'R3', '2:25'],
    ['Eric Wisely', 'Calf slicer', 'outras', 2012, 'UFC on Fox 2', 'R1', '1:43'],
    ['Jonathan Brookins', 'Anaconda', 'ana', 2012, 'TUF 15 Finale', 'R2', '2:42'],
    ['Andy Ogle', 'Triângulo', 'outras', 2014, 'UFC Jaraguá do Sul', 'R3', '2:40'],
    ['Hatsu Hioki', 'Anaconda', 'ana', 2014, 'UFC Auckland', 'R2', '4:32'],
    ['Nik Lentz', 'Guilhotina', 'gui', 2015, 'UFC Goiânia', 'R3', '1:10'],
    ['Myles Jury', 'Guilhotina', 'gui', 2015, 'UFC on Fox 17', 'R1', '3:05'],
    ['Will Brooks', 'Mata-leão', 'ml', 2017, 'UFC 210', 'R1', '2:30'],
    ['Clay Guida', 'Guilhotina', 'gui', 2018, 'UFC 225', 'R1', '2:18'],
    ['Christos Giagos', 'Mata-leão', 'ml', 2018, 'UFC São Paulo', 'R2', '3:22'],
    ['Jim Miller', 'Mata-leão', 'ml', 2018, 'UFC on Fox 31', 'R1', '1:15'],
    ['David Teymur', 'Anaconda', 'ana', 2019, 'UFC Fortaleza', 'R2', '0:55'],
    ['Kevin Lee', 'Guilhotina', 'gui', 2020, 'UFC Brasília', 'R3', '0:28', '#luta-1'],
    ['Dustin Poirier', 'Mata-leão', 'ml', 2021, 'UFC 269', 'R3', '1:02', '#luta-4'],
    ['Justin Gaethje', 'Mata-leão', 'ml', 2022, 'UFC 274', 'R1', '3:22', '#luta-5'],
    ['Mateusz Gamrot', 'Face crank*', 'outras', 2025, 'UFC Rio', 'R2', '2:48']
  ];
  var lista = $('#parede-lista'), parede = $('#parede'), filtros = $('#parede-filtros');
  SUBS.forEach(function (s, i) {
    var n = (i < 9 ? '0' : '') + (i + 1), li = document.createElement('li');
    li.className = 'pc' + (s[7] ? ' no-site' : ''); li.setAttribute('data-t', s[2]);
    li.innerHTML = '<div class="pc-in"><div class="pc-f" data-n="' + n + '">' +
      '<p class="pc-topo"><span class="pc-n">' + n + '</span><span class="pc-ano">' + s[3] + '</span></p>' +
      '<p class="pc-q">' + s[0].replace(' ', '<br>') + '</p><p class="pc-ev">' + s[4] + '</p>' +
      '<p class="pc-pe"><span class="pc-tec">' + s[1] + '</span><span class="pc-tempo">' + s[5] + ' ' + s[6] + '</span></p>' +
      (s[7] ? '<a class="pc-link" href="' + s[7] + '" aria-label="Ver a luta contra ' + s[0] + '"></a>' : '') +
      '</div><div class="pc-v" aria-hidden="true"><b>' + n + '</b></div></div>';
    lista.appendChild(li);
  });
  var GR = [['todas', 'Todas'], ['ml', 'Mata-leão'], ['gui', 'Guilhotina'], ['ana', 'Anaconda'], ['braco', 'Chave de braço'], ['outras', 'Outras']];
  GR.forEach(function (g) {
    var qt = g[0] === 'todas' ? 17 : SUBS.filter(function (s) { return s[2] === g[0]; }).length;
    var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'pf' + (g[0] === 'todas' ? ' on' : '');
    bt.innerHTML = '<span>' + g[1] + '</span><i>' + qt + '</i>';
    bt.setAttribute('aria-pressed', g[0] === 'todas' ? 'true' : 'false');
    bt.addEventListener('click', function () {
      destrava();
      $$('.pf', filtros).forEach(function (x) { x.classList.toggle('on', x === bt); x.setAttribute('aria-pressed', x === bt ? 'true' : 'false'); });
      parede.classList.toggle('filtrando', g[0] !== 'todas');
      $$('.pc', lista).forEach(function (li) { li.classList.toggle('sel', li.getAttribute('data-t') === g[0]); });
    });
    filtros.appendChild(bt);
  });
  var aberta = false;
  function destrava() {
    if (aberta) return; aberta = true;
    parede.classList.add('aberta');
    $$('.pc', lista).forEach(function (li, i) { setTimeout(function () { li.classList.add('on'); }, i * 80 * lento); });
  }
  $('#destrava').addEventListener('click', destrava);

  /* ---------- segredo: a finalização da visita, no rodapé ---------- */
  var sorteio = $('#sorteio'), ultimo = -1;
  function sorteia() {
    var k; do { k = (Math.random() * SUBS.length) | 0; } while (k === ultimo); ultimo = k;
    var s = SUBS[k];
    sorteio.classList.remove('troca'); void sorteio.offsetWidth; sorteio.classList.add('troca');
    setTimeout(function () {
      $('#so-n').textContent = (k < 9 ? '0' : '') + (k + 1) + ' de 17';
      $('#so-q').textContent = s[0];
      $('#so-g').textContent = s[1].replace('*', '') + ' · ' + s[4] + ' · ' + s[3];
    }, 200);
  }
  sorteia(); $('#sorteia').addEventListener('click', sorteia);
  var rodIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); rodIO.disconnect(); } }); }, { threshold: 0.2 });
  rodIO.observe($('.rodape'));

  /* ---------- a carta da pesagem gira com o mouse ---------- */
  var carta = $('#carta');
  if (carta && window.matchMedia('(hover:hover)').matches) {
    carta.addEventListener('mousemove', function (e) {
      var r = carta.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      carta.style.setProperty('--ry', ((x - 0.5) * 14).toFixed(2) + 'deg');
      carta.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg');
      carta.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
      carta.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
    });
    carta.addEventListener('mouseleave', function () { carta.style.setProperty('--rx', '0deg'); carta.style.setProperty('--ry', '0deg'); });
  }

  /* ---------- próxima luta ---------- */
  var alvo = new Date('2026-12-12T19:00:00-08:00'), hoje = new Date();
  var dias = Math.ceil((alvo - hoje) / 864e5), pd = $('#prox-dias');
  pd.textContent = dias > 1 ? 'Faltam ' + dias + ' dias' : dias === 1 ? 'é amanhã' : dias === 0 ? 'é hoje' : 'luta já realizada';

  /* ---------- menu: a faixa aberta ---------- */
  var menu = $('#menu'), abre = $('#abre-menu'), fecha = $('#fecha-menu');
  function abreMenu() { menu.hidden = false; abre.setAttribute('aria-expanded', 'true'); doc.classList.add('travado'); setTimeout(function () { $('a', menu).focus(); }, 30); }
  function fechaMenu() { menu.hidden = true; abre.setAttribute('aria-expanded', 'false'); doc.classList.remove('travado'); abre.focus(); }
  abre.addEventListener('click', function () { menu.hidden ? abreMenu() : fechaMenu(); });
  fecha.addEventListener('click', fechaMenu);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) fechaMenu(); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { menu.hidden = true; abre.setAttribute('aria-expanded', 'false'); doc.classList.remove('travado'); }); });

  /* ---------- esteiras de fotos: andam sozinhas e aceleram com a rolagem ---------- */
  var esteiras = [];
  $$('.fita').forEach(function (f) {
    var tr = $('.fita-trilho', f), pt = $('.fita-ponta', f);
    if (pt) { f.appendChild(pt); pt.querySelector('span').innerHTML = 'segure ou<br>arraste'; }
    var orig = $$('.fx-quadro', tr), e = { f: f, tr: tr, x: 0, set: 0, vis: false, para: false, ativo: false, x0: 0, s0: 0, moveu: false };
    function monta() {
      $$('.clone', tr).forEach(function (c) { c.remove(); });
      var w = tr.scrollWidth;
      e.set = 0;
      var add = function () { orig.forEach(function (q) { var c = q.cloneNode(true); c.classList.add('clone'); c.setAttribute('aria-hidden', 'true'); var im = c.querySelector('img'); im.alt = ''; im.loading = 'eager'; tr.appendChild(c); }); };
      add();
      e.set = tr.children[orig.length].offsetLeft - orig[0].offsetLeft;
      var vezes = Math.ceil((window.innerWidth * 2) / Math.max(1, e.set));
      for (var i = 0; i < vezes; i++) add();
    }
    monta();
    window.addEventListener('resize', function () { monta(); });
    new IntersectionObserver(function (es) { e.vis = es[0].isIntersecting; }).observe(f);
    f.addEventListener('mouseenter', function () { e.para = true; });
    f.addEventListener('mouseleave', function () { e.para = false; });
    f.addEventListener('pointerdown', function (ev) { e.ativo = true; e.moveu = false; e.x0 = ev.clientX; e.s0 = e.x; f.classList.add('arrastando'); });
    window.addEventListener('pointermove', function (ev) { if (!e.ativo) return; var d = ev.clientX - e.x0; if (Math.abs(d) > 3) e.moveu = true; e.x = e.s0 + d; });
    window.addEventListener('pointerup', function () { e.ativo = false; f.classList.remove('arrastando'); });
    f.addEventListener('wheel', function (ev) { if (Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) { e.x -= ev.deltaX; ev.preventDefault(); } }, { passive: false });
    f.addEventListener('click', function (ev) { if (e.moveu) { ev.preventDefault(); ev.stopPropagation(); } }, true);
    esteiras.push(e);
  });
  var ultY = window.scrollY, impulso = 0, tAnt = performance.now();
  (function anda(t) {
    var dt = Math.min(64, t - tAnt); tAnt = t;
    var dy = window.scrollY - ultY; ultY = window.scrollY;
    impulso += (dy * 0.9 - impulso) * 0.12;
    esteiras.forEach(function (e) {
      if (!e.vis || e.ativo) { norm(e); return; }
      var vel = (e.para ? 0 : 0.045 / lento) * dt + impulso;
      e.x -= vel; norm(e);
    });
    requestAnimationFrame(anda);
  })(tAnt);
  function norm(e) {
    if (e.set > 0) { while (e.x <= -e.set) e.x += e.set; while (e.x > 0) e.x -= e.set; }
    e.tr.style.transform = 'translate3d(' + e.x.toFixed(1) + 'px,0,0)';
  }

  /* ---------- v10: ginásio vazio (luta 1): cena presa na rolagem, enche, pisca lotado e esvazia ---------- */
  (function () {
    var svg = document.getElementById('arena-svg'); if (!svg) return;
    var W = 1100, CX = 550, CY = 478, SIN = Math.sin(57 * Math.PI / 180), COS = Math.cos(57 * Math.PI / 180), EX = 1.22;
    function P(X, Y, Z) { return [CX + X, CY - (Y * SIN + Z * COS)]; }
    function pts(arr) { return arr.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
    function anel(r, z, n, fase) { var o = []; for (var i = 0; i < n; i++) { var t = fase + i / n * Math.PI * 2; o.push(P(r * EX * Math.cos(t), r * Math.sin(t), z)); } return o; }
    function oct(r, z) { var o = []; for (var i = 0; i < 8; i++) { var t = Math.PI / 8 + i * Math.PI / 4; o.push(P(r * Math.cos(t), r * Math.sin(t), z)); } return o; }
    var h = [];
    h.push('<defs><radialGradient id="ar-luz" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#F7F2E9" stop-opacity=".2"/><stop offset=".55" stop-color="#F7F2E9" stop-opacity=".06"/><stop offset="1" stop-color="#F7F2E9" stop-opacity="0"/></radialGradient>' +
      '<filter id="ar-blur" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="16"/></filter><linearGradient id="ar-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7F2E9" stop-opacity="0"/><stop offset="1" stop-color="#F7F2E9" stop-opacity=".07"/></linearGradient></defs>');
    /* piso e borda da arquibancada */
    h.push('<polygon class="ar-piso" points="' + pts(anel(150, 0, 90, 0)) + '"/>');
    /* cadeiras: 16 fileiras, 10 setores com corredores, túneis nas fileiras de baixo */
    var cad = [], n = 0;
    for (var f = 0; f < 16; f++) {
      var r = 168 + f * 17, z = 12 + f * 10;
      var per = Math.PI * 2 * r * 1.11, qt = Math.floor(per / 12.5);
      for (var k = 0; k < qt; k++) {
        var t = k / qt * Math.PI * 2, g = (t * 180 / Math.PI) % 36;
        if (g < 2.6) continue;
        if (f < 5 && Math.abs(g - 18) < 3.2) continue;
        var X = r * EX * Math.cos(t), Y = r * Math.sin(t), p = P(X, Y, z);
        var dx = -r * EX * Math.sin(t), dy = -(r * Math.cos(t) * SIN), ang = Math.atan2(dy, dx) * 180 / Math.PI;
        var d1 = Math.min(.999, Math.random() * .75 + (15 - f) / 15 * .25), d2 = Math.random();
        cad.push([p[1], '<rect x="-4" y="-2.6" width="8" height="5.2" rx="1.2" transform="translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ') rotate(' + ang.toFixed(1) + ')" data-a="' + d1.toFixed(4) + '" data-b="' + d2.toFixed(4) + '"/>']);
        n++;
      }
    }
    cad.sort(function (a, b) { return a[0] - b[0]; });
    var atras = cad.filter(function (c) { return c[0] < CY - 60; }), frente = cad.filter(function (c) { return c[0] >= CY - 60; });
    h.push('<g class="ar-cad">' + atras.map(function (c) { return c[1]; }).join('') + '</g>');
    /* cone de luz e octógono */
    var topo = oct(84, 46);
    var oy = P(0, 0, 0)[1]; h.push('<polygon class="ar-cone" filter="url(#ar-blur)" points="' + pts([[CX - 34, 0], [CX + 34, 0], [CX + 165, oy + 36], [CX - 165, oy + 36]]) + '"/>');
    h.push('<ellipse class="ar-poca" cx="' + CX + '" cy="' + P(0, 0, 10)[1] + '" rx="190" ry="110" fill="url(#ar-luz)"/>');
    var base = oct(92, 0), lona = oct(92, 10);
    h.push('<polygon class="ar-base" points="' + pts(base) + '"/>');
    h.push('<polygon class="ar-lona" points="' + pts(lona) + '"/>');
    h.push('<polygon class="ar-centro" points="' + pts(oct(30, 10)) + '"/>');
    /* lutadores */
    var c1 = P(-38, 4, 10), c2 = P(38, -6, 10);
    h.push('<ellipse class="ar-sombra" cx="' + c1[0] + '" cy="' + (c1[1] + 4) + '" rx="12" ry="5"/><ellipse class="ar-sombra" cx="' + c2[0] + '" cy="' + (c2[1] + 4) + '" rx="12" ry="5"/>');
    h.push('<circle class="ar-luta ar-c" cx="' + c1[0] + '" cy="' + (c1[1] - 2) + '" r="9"/><circle class="ar-luta" cx="' + c2[0] + '" cy="' + (c2[1] - 2) + '" r="9"/>');
    h.push('<text class="ar-nome" x="' + c1[0] + '" y="' + (c1[1] - 20) + '">Charles</text><text class="ar-nome" x="' + c2[0] + '" y="' + (c2[1] - 20) + '">Lee</text>');
    /* grade: postes e trilho */
    var gd = '';
    for (var i = 0; i < 8; i++) { var a1 = lona[i], b1 = topo.length ? oct(92, 50)[i] : a1; gd += '<line x1="' + a1[0].toFixed(1) + '" y1="' + a1[1].toFixed(1) + '" x2="' + b1[0].toFixed(1) + '" y2="' + b1[1].toFixed(1) + '"/>'; }
    h.push('<polygon class="ar-tela" points="' + pts(oct(92, 50)) + '"/><g class="ar-poste">' + gd + '</g>');
    h.push('<g class="ar-cad">' + frente.map(function (c) { return c[1]; }).join('') + '</g>');
    /* placar central pendurado */
    var py = P(0, 0, 330)[1], pw = 250, ph = 112, px = CX - pw / 2, pt = py - ph;
    h.push('<g class="ar-placar"><line x1="' + (px + 24) + '" y1="0" x2="' + (px + 24) + '" y2="' + pt + '"/><line x1="' + (px + pw - 24) + '" y1="0" x2="' + (px + pw - 24) + '" y2="' + pt + '"/>' +
      '<polygon class="ar-pl-base" points="' + pts([[px, py], [px + pw, py], [px + pw - 18, py + 14], [px + 18, py + 14]]) + '"/>' +
      '<rect class="ar-pl-face" x="' + px + '" y="' + pt + '" width="' + pw + '" height="' + ph + '"/>' +
      '<text class="ar-pl-rot" x="' + CX + '" y="' + (pt + 28) + '">PÚBLICO</text>' +
      '<text class="ar-pl-num" id="ar-num" x="' + CX + '" y="' + (pt + 92) + '">0</text></g>');
    svg.innerHTML = h.join('');
    var bloco = document.getElementById('arena'), num = document.getElementById('ar-num'), rot = svg.querySelector('.ar-pl-rot');
    var trilho = document.getElementById('arena-trilho'), fase = document.getElementById('arena-fase'), barra = document.getElementById('arena-barra');
    var els = Array.prototype.slice.call(svg.querySelectorAll('.ar-cad rect'));
    var A = els.map(function (e) { return +e.getAttribute('data-a'); }), B = els.map(function (e) { return +e.getAttribute('data-b'); });
    var est = new Uint8Array(els.length), CAP = 11000, ultimo = -1, faseAtual = '';
    var fmt = function (v) { return Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
    var TXT = {
      enche: 'O Nilson Nelson cabe cerca de 11 mil pessoas',
      cheio: 'Luta principal no Brasil, com o Charles em casa',
      esvazia: 'Mas a pandemia fechou os portões',
      zero: 'Público: 0. O primeiro evento da história do UFC sem torcida'
    };
    function quadro() {
      var r = trilho.getBoundingClientRect(), vh = innerHeight, tot = trilho.offsetHeight - vh;
      var p = Math.max(0, Math.min(1, -r.top / tot));
      if (Math.abs(p - ultimo) < 0.0005) return; ultimo = p;
      var enche = Math.min(1, p / 0.36), sai = Math.max(0, Math.min(1, (p - 0.56) / 0.34));
      var acesas = 0;
      for (var i = 0; i < els.length; i++) {
        var on = (enche >= A[i] && !(sai >= B[i])) ? 1 : 0;
        if (on) acesas++;
        if (on !== est[i]) { est[i] = on; if (on) els[i].classList.add('on'); else els[i].classList.remove('on'); }
      }
      var cheioTotal = enche >= 1 && sai <= 0;
      var valor = cheioTotal ? CAP : Math.round(CAP * acesas / els.length);
      num.textContent = fmt(valor);
      var f = p < 0.36 ? 'enche' : (p < 0.56 ? 'cheio' : (p < 0.9 ? 'esvazia' : 'zero'));
      if (f !== faseAtual) {
        faseAtual = f; fase.textContent = TXT[f];
        bloco.classList.toggle('lotado', f === 'cheio');
        bloco.classList.toggle('zero', f === 'zero');
        rot.textContent = f === 'cheio' ? 'LOTADO' : 'PÚBLICO';
      }
      barra.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    }
    var pedido = false;
    function pede() { if (!pedido) { pedido = true; requestAnimationFrame(function () { pedido = false; quadro(); }); } }
    addEventListener('scroll', pede, { passive: true }); addEventListener('resize', function () { ultimo = -1; pede(); });
    quadro();
  })();

  /* ---------- v8: sequência (luta 2), quadros (luta 4) e sobe e desce (luta 6) ---------- */
  ['seq', 'trip', 'sobe'].forEach(function (id) {
    var el = document.getElementById(id); if (!el) return;
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { el.classList.add('on'); o.disconnect(); } }, { threshold: 0.15 }).observe(el);
  });

  rodaIntro();
  rolar();
})();
