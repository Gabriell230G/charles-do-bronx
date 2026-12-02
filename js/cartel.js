/* Charles do Bronx · cartel: a linha do tempo de 49 lutas */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* data, evento, local, adversário, resultado (V/D/N), tipo (fin/ko/dec/out), método, round, tempo, bônus, nota, título */
  var L = [
    ['2008-03-15', 'Predador FC 9', 'São Paulo', 'Jackson Pontes', 'V', 'fin', 'Mata-leão', 'R1', '2:11', '', 'Estreia profissional, quartas do Grand Prix', ''],
    ['2008-03-15', 'Predador FC 9', 'São Paulo', 'Viscardi Andrade', 'V', 'ko', 'Nocaute técnico', 'R2', '2:47', '', 'Semifinal do Grand Prix, na mesma noite', ''],
    ['2008-03-15', 'Predador FC 9', 'São Paulo', 'Diego Braga', 'V', 'ko', 'Nocaute técnico', 'R1', '2:30', '', 'Final: três vitórias numa noite', 'Campeão do Grand Prix'],
    ['2008-12-13', 'Kawai Arena 1', 'São José dos Campos', 'Mehdi Baghdad', 'V', 'ko', 'Nocaute técnico', 'R1', '1:01', '', 'Estreia no peso-leve', ''],
    ['2008-12-29', 'Korea Fight 1', 'Santos', 'Daniel Fernandes', 'V', 'ko', 'Nocaute', '', '', '', '', ''],
    ['2008-12-29', 'Korea Fight 1', 'Santos', 'Elieni Silva', 'V', 'ko', 'Nocaute técnico', 'R2', '', '', 'Segunda luta na mesma noite', ''],
    ['2009-03-21', 'Jungle Fight 12', 'Rio de Janeiro', 'Carlos Soares', 'V', 'fin', 'Chave de braço triangular', 'R1', '2:48', '', '', ''],
    ['2009-04-17', 'Ring of Combat 24', 'Atlantic City (EUA)', 'Dom Stanco', 'V', 'fin', 'Mata-leão', 'R1', '3:33', '', 'Primeira luta nos Estados Unidos', ''],
    ['2009-09-18', 'First Class Fight 3', 'São Paulo', 'Alexandre Bezerra', 'V', 'fin', 'Anaconda', 'R2', '1:11', '', '', ''],
    ['2009-09-26', 'Eagle FC 1', 'Guarulhos', 'Eduardo Pachu', 'V', 'dec', 'Decisão dividida', '', '', '', '', ''],
    ['2010-02-14', 'Warriors Challenge 5', 'Porto Belo', 'Rosenildo Rocha', 'V', 'fin', 'Mata-leão', 'R1', '1:21', '', '', ''],
    ['2010-02-14', 'Warriors Challenge 5', 'Porto Belo', 'Diego Battaglia', 'V', 'ko', 'Nocaute (slam)', 'R1', '', '', 'Segunda luta na mesma noite. Chega ao UFC com 12-0', ''],
    ['2010-08-01', 'UFC Live 2', 'San Diego (EUA)', 'Darren Elkins', 'V', 'fin', 'Chave de braço triangular', 'R1', '0:41', 'FDN', 'Estreia no UFC', ''],
    ['2010-09-15', 'UFC Austin', 'Austin (EUA)', 'Efraín Escudero', 'V', 'fin', 'Mata-leão', 'R3', '2:25', 'FDN', 'Escudero não bateu o peso', ''],
    ['2010-12-11', 'UFC 124', 'Montreal (Canadá)', 'Jim Miller', 'D', 'out', 'Chave de joelho', 'R1', '1:59', '', 'Primeira derrota da carreira', ''],
    ['2011-06-26', 'UFC Live 4', 'Pittsburgh (EUA)', 'Nik Lentz', 'N', 'out', 'Joelhada ilegal', 'R2', '1:48', 'LDN', 'Era vitória por mata-leão, anulada', ''],
    ['2011-08-14', 'UFC Live 5', 'Milwaukee (EUA)', 'Donald Cerrone', 'D', 'out', 'Nocaute técnico', 'R1', '3:01', '', '', ''],
    ['2012-01-28', 'UFC on Fox 2', 'Chicago (EUA)', 'Eric Wisely', 'V', 'fin', 'Calf slicer', 'R1', '1:43', 'FDN', 'Estreia no peso-pena', ''],
    ['2012-06-01', 'TUF 15 Finale', 'Las Vegas (EUA)', 'Jonathan Brookins', 'V', 'fin', 'Anaconda', 'R2', '2:42', '', '', ''],
    ['2012-09-22', 'UFC 152', 'Toronto (Canadá)', 'Cub Swanson', 'D', 'out', 'Nocaute', 'R1', '2:40', '', 'Charles não bateu o peso', ''],
    ['2013-07-06', 'UFC 162', 'Las Vegas (EUA)', 'Frankie Edgar', 'D', 'out', 'Decisão unânime', 'R3', '5:00', 'LDN', '', ''],
    ['2014-02-15', 'UFC Jaraguá do Sul', 'Jaraguá do Sul', 'Andy Ogle', 'V', 'fin', 'Triângulo', 'R3', '2:40', 'PDN', '', ''],
    ['2014-06-28', 'UFC Auckland', 'Auckland (Nova Zelândia)', 'Hatsu Hioki', 'V', 'fin', 'Anaconda', 'R2', '4:32', 'PDN', '', ''],
    ['2014-12-12', 'TUF 20 Finale', 'Las Vegas (EUA)', 'Jeremy Stephens', 'V', 'dec', 'Decisão unânime', 'R3', '5:00', '', 'Charles não bateu o peso', ''],
    ['2015-05-30', 'UFC Goiânia', 'Goiânia', 'Nik Lentz', 'V', 'fin', 'Guilhotina', 'R3', '1:10', 'PDN LDN', '', ''],
    ['2015-08-23', 'UFC Saskatoon', 'Saskatoon (Canadá)', 'Max Holloway', 'D', 'out', 'Lesão no pescoço', 'R1', '1:39', '', 'A derrota que ele vingaria em 2026', ''],
    ['2015-12-19', 'UFC on Fox 17', 'Orlando (EUA)', 'Myles Jury', 'V', 'fin', 'Guilhotina', 'R1', '3:05', '', 'Charles não bateu o peso', ''],
    ['2016-08-27', 'UFC on Fox 21', 'Vancouver (Canadá)', 'Anthony Pettis', 'D', 'out', 'Guilhotina', 'R3', '1:49', '', '', ''],
    ['2016-11-05', 'TUF América Latina 3', 'Cidade do México', 'Ricardo Lamas', 'D', 'out', 'Guilhotina', 'R2', '2:13', '', 'Charles não bateu o peso', ''],
    ['2017-04-08', 'UFC 210', 'Buffalo (EUA)', 'Will Brooks', 'V', 'fin', 'Mata-leão', 'R1', '2:30', 'PDN', 'Volta ao peso-leve', ''],
    ['2017-12-02', 'UFC 218', 'Detroit (EUA)', 'Paul Felder', 'D', 'out', 'Nocaute técnico', 'R2', '4:06', '', 'Última derrota antes das 11 seguidas', ''],
    ['2018-06-09', 'UFC 225', 'Chicago (EUA)', 'Clay Guida', 'V', 'fin', 'Guilhotina', 'R1', '2:18', 'PDN', 'Começa a sequência de 11 vitórias', ''],
    ['2018-09-22', 'UFC São Paulo', 'São Paulo', 'Christos Giagos', 'V', 'fin', 'Mata-leão', 'R2', '3:22', 'PDN', 'Recorde de finalizações do UFC (11)', ''],
    ['2018-12-15', 'UFC on Fox 31', 'Milwaukee (EUA)', 'Jim Miller', 'V', 'fin', 'Mata-leão', 'R1', '1:15', 'PDN', 'Revanche da primeira derrota', ''],
    ['2019-02-02', 'UFC Fortaleza', 'Fortaleza', 'David Teymur', 'V', 'fin', 'Anaconda', 'R2', '0:55', 'PDN', '', ''],
    ['2019-05-18', 'UFC Rochester', 'Rochester (EUA)', 'Nik Lentz', 'V', 'ko', 'Nocaute técnico', 'R2', '2:11', '', '', ''],
    ['2019-11-16', 'UFC São Paulo', 'São Paulo', 'Jared Gordon', 'V', 'ko', 'Nocaute', 'R1', '1:26', 'PDN', '', ''],
    ['2020-03-14', 'UFC Brasília', 'Brasília', 'Kevin Lee', 'V', 'fin', 'Guilhotina', 'R3', '0:28', 'PDN', 'Lee não bateu o peso', ''],
    ['2020-12-12', 'UFC 256', 'Las Vegas (EUA)', 'Tony Ferguson', 'V', 'dec', 'Decisão unânime', 'R3', '5:00', '', 'Garante a disputa do cinturão', ''],
    ['2021-05-15', 'UFC 262', 'Houston (EUA)', 'Michael Chandler', 'V', 'ko', 'Nocaute técnico', 'R2', '0:19', 'PDN', 'Comeback of the Year', 'Campeão peso-leve'],
    ['2021-12-11', 'UFC 269', 'Las Vegas (EUA)', 'Dustin Poirier', 'V', 'fin', 'Mata-leão', 'R3', '1:02', 'PDN', 'Finalização do Ano', 'Defendeu o cinturão'],
    ['2022-05-07', 'UFC 274', 'Phoenix (EUA)', 'Justin Gaethje', 'V', 'fin', 'Mata-leão', 'R1', '3:22', '', 'Perdeu o cinturão na balança, por meia libra', ''],
    ['2022-10-22', 'UFC 280', 'Abu Dhabi (EAU)', 'Islam Makhachev', 'D', 'out', 'Triângulo de braço', 'R2', '3:16', '', 'Disputa do cinturão vago', ''],
    ['2023-06-10', 'UFC 289', 'Vancouver (Canadá)', 'Beneil Dariush', 'V', 'ko', 'Nocaute técnico', 'R1', '4:10', 'PDN', '', ''],
    ['2024-04-13', 'UFC 300', 'Las Vegas (EUA)', 'Arman Tsarukyan', 'D', 'out', 'Decisão dividida', 'R3', '5:00', '', 'Eliminatória pelo cinturão', ''],
    ['2024-11-16', 'UFC 309', 'Nova York (EUA)', 'Michael Chandler', 'V', 'dec', 'Decisão unânime', 'R5', '5:00', 'LDN', '', ''],
    ['2025-06-28', 'UFC 317', 'Las Vegas (EUA)', 'Ilia Topuria', 'D', 'out', 'Nocaute', 'R1', '2:27', '', 'Disputa do cinturão vago', ''],
    ['2025-10-11', 'UFC Rio', 'Rio de Janeiro', 'Mateusz Gamrot', 'V', 'fin', 'Face crank*', 'R2', '2:48', 'PDN', 'Recordes de 17 finalizações e 21 vitórias antes do fim no UFC', ''],
    ['2026-03-07', 'UFC 326', 'Las Vegas (EUA)', 'Max Holloway', 'V', 'dec', 'Decisão unânime (50-45 x3)', 'R5', '5:00', '', '11 anos depois de Saskatoon', 'Campeão BMF'],
    ['2026-12-12', 'UFC 335', 'Las Vegas (EUA)', 'Diego Lopes', 'P', 'out', 'Valendo o cinturão BMF', '5 rounds', '', '', 'Próxima luta', '']
  ];
  var BON = { PDN: 'Performance da Noite', LDN: 'Luta da Noite', FDN: 'Finalização da Noite' };

  /* cartel acumulado, da primeira para a última */
  var v = 0, d = 0, n = 0;
  L.forEach(function (f) {
    if (f[4] === 'V') v++; else if (f[4] === 'D') d++; else if (f[4] === 'N') n++;
    f.cartel = f[4] === 'P' ? '' : v + '-' + d + (n ? '-' + n : '');
    f.ufc = f[1].indexOf('UFC') > -1 || f[1].indexOf('TUF') > -1;
  });

  function filtro(f, k) {
    if (k === 'todos') return true;
    if (k === 'vit') return f[4] === 'V';
    if (k === 'der') return f[4] === 'D';
    if (k === 'fin') return f[4] === 'V' && f[5] === 'fin';
    if (k === 'ko') return f[4] === 'V' && f[5] === 'ko';
    if (k === 'dec') return f[4] === 'V' && f[5] === 'dec';
    if (k === 'bon') return !!f[9];
    if (k === 'tit') return !!f[11];
    return true;
  }
  var FIL = [['todos', 'Tudo'], ['vit', 'Vitórias'], ['der', 'Derrotas'], ['fin', 'Finalizações'], ['ko', 'Nocautes'], ['dec', 'Decisões'], ['bon', 'Com bônus'], ['tit', 'Títulos']];
  var boxF = $('#linha-filtros');
  FIL.forEach(function (x, i) {
    var q = L.filter(function (f) { return f[4] !== 'P' && filtro(f, x[0]); }).length;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'pf' + (i ? '' : ' on'); b.setAttribute('data-f', x[0]);
    b.setAttribute('aria-pressed', i ? 'false' : 'true');
    b.innerHTML = '<span>' + x[1] + '</span><i>' + q + '</i>';
    boxF.appendChild(b);
  });

  var lista = $('#linha-lista'), regua = $('#linha-regua'), anoGrande = $('#linha-ano');
  var anos = [];
  L.slice().reverse().forEach(function (f) { var a = f[0].slice(0, 4); if (anos.indexOf(a) < 0) anos.push(a); });
  anos.forEach(function (a) {
    var sec = document.createElement('section'); sec.className = 'la'; sec.id = 'ano-' + a; sec.setAttribute('data-ano', a);
    var h = '<h3 class="la-ano">' + a + '</h3><ol class="la-lista">';
    L.filter(function (f) { return f[0].slice(0, 4) === a; }).reverse().forEach(function (f) {
      var dt = f[0].split('-'), res = { V: 'Vitória', D: 'Derrota', N: 'Sem resultado', P: 'A seguir' }[f[4]];
      var chips = '';
      if (f[11]) chips += '<span class="ch ch-t">' + f[11] + '</span>';
      f[9].split(' ').forEach(function (b) { if (b) chips += '<span class="ch">' + BON[b] + '</span>'; });
      if (!f.ufc) chips += '<span class="ch ch-pre">Antes do UFC</span>';
      h += '<li class="lt r-' + f[4] + (f[11] ? ' tit' : '') + '" data-tipo="' + f[5] + '">' +
        '<div class="lt-res"><b>' + f[4].replace('N', 'SR').replace('P', '?') + '</b><span>' + res + '</span></div>' +
        '<div class="lt-corpo"><p class="lt-meta">' + dt[2] + '/' + dt[1] + ' · ' + f[1] + ' · ' + f[2] + '</p>' +
        '<p class="lt-q">' + f[3] + '</p><p class="lt-met">' + f[6] + (f[10] ? ' <span>· ' + f[10] + '</span>' : '') + '</p>' +
        (chips ? '<p class="lt-chips">' + chips + '</p>' : '') + '</div>' +
        '<div class="lt-pt"><b>' + (f[7] || '') + '</b><span>' + (f[8] || '') + '</span>' + (f.cartel ? '<i>' + f.cartel + '</i>' : '') + '</div></li>';
    });
    sec.innerHTML = h + '</ol>';
    lista.appendChild(sec);
    var li = document.createElement('li'); li.innerHTML = '<button type="button" data-ano="' + a + '">' + a + '</button>';
    regua.appendChild(li);
  });

  boxF.addEventListener('click', function (e) {
    var b = e.target.closest('.pf'); if (!b) return;
    var k = b.getAttribute('data-f');
    $$('.pf', boxF).forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    var lis = $$('.lt', lista), idx = 0;
    L.slice().reverse().forEach(function (f, i) { lis[i].hidden = !(f[4] === 'P' ? k === 'todos' : filtro(f, k)); });
    $$('.la', lista).forEach(function (s) {
      var vazio = !$$('.lt', s).some(function (x) { return !x.hidden; });
      s.hidden = vazio;
      $('button[data-ano="' + s.getAttribute('data-ano') + '"]', regua).classList.toggle('vazio', vazio);
    });
    agenda();
  });
  regua.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var s = $('#ano-' + b.getAttribute('data-ano'));
    window.scrollTo({ top: s.getBoundingClientRect().top + window.scrollY - 140, behavior: 'smooth' });
  });

  var atual = '';
  function marca() {
    var a = anos[0];
    $$('.la', lista).forEach(function (s) { if (!s.hidden && s.getBoundingClientRect().top < window.innerHeight * 0.4) a = s.getAttribute('data-ano'); });
    if (a !== atual) {
      atual = a; anoGrande.textContent = a;
      anoGrande.classList.remove('troca'); void anoGrande.offsetWidth; anoGrande.classList.add('troca');
      $$('button', regua).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-ano') === a); });
    }
    var tot = lista.getBoundingClientRect(), p = Math.max(0, Math.min(1, (window.innerHeight * 0.4 - tot.top) / tot.height));
    lista.style.setProperty('--p', p.toFixed(3));
  }
  var pedido = false;
  function agenda() { if (!pedido) { pedido = true; requestAnimationFrame(function () { pedido = false; marca(); }); } }
  window.addEventListener('scroll', agenda, { passive: true });
  window.addEventListener('resize', agenda);
  marca();

  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }); }, { threshold: 0.15 });
  $$('.lt').forEach(function (x) { io.observe(x); });
})();
