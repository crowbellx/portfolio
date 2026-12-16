(function () {
  document.documentElement.classList.add('js');
  var reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Entrada dos elementos ao rolar
  var itens = document.querySelectorAll('.reveal');
  if (reduzido || !('IntersectionObserver' in window)) {
    itens.forEach(function (el) { el.classList.add('visivel'); });
  } else {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e, i) {
        if (e.isIntersecting) {
          setTimeout(function () { e.target.classList.add('visivel'); }, (i % 4) * 90);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px 120px 0px' });
    itens.forEach(function (el) { obs.observe(el); });
  }

  // Menu mobile
  var btn = document.getElementById('btnMenu');
  var menu = document.getElementById('menuMobile');
  function fechar() {
    menu.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Abrir menu');
  }
  btn.addEventListener('click', function () {
    var abrir = menu.hidden;
    menu.hidden = !abrir;
    btn.setAttribute('aria-expanded', String(abrir));
    btn.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', fechar); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) fechar(); });

  // Link ativo conforme a seção visível
  var links = {};
  document.querySelectorAll('.nav a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var obsSecao = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting && links[e.target.id]) {
          Object.values(links).forEach(function (a) { a.classList.remove('ativo'); });
          links[e.target.id].classList.add('ativo');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    ['inicio', 'servicos', 'projetos', 'sobre', 'contato'].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) obsSecao.observe(s);
    });
  }
})();
