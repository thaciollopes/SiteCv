// Animação de entrada (reveal) + modais de projeto.
(function () {
  'use strict';

  // ---- Reveal ao rolar ----
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('show'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  // ---- Modais ----
  function abrir(id) {
    var m = document.getElementById(id);
    if (!m) return;
    m.hidden = false;
    document.body.classList.add('modal-open');
    var btn = m.querySelector('[data-close]');
    if (btn) btn.focus();
  }
  function fechar(m) {
    m.hidden = true;
    if (!document.querySelector('.modal-backdrop:not([hidden])')) {
      document.body.classList.remove('modal-open');
    }
  }

  document.querySelectorAll('[data-open]').forEach(function (b) {
    b.addEventListener('click', function () { abrir(b.getAttribute('data-open')); });
  });

  document.querySelectorAll('.modal-backdrop').forEach(function (back) {
    back.addEventListener('click', function (e) { if (e.target === back) fechar(back); });
    var c = back.querySelector('[data-close]');
    if (c) c.addEventListener('click', function () { fechar(back); });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(fechar);
    }
  });

  // ---- Tema claro / escuro ----
  var root = document.documentElement;
  var KEY = 'cv-theme';
  var toggle = document.getElementById('themeToggle');
  function aplicarTema(theme) {
    if (theme === 'light') root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
    if (toggle) toggle.textContent = theme === 'light' ? '☀️' : '🌙';
  }
  var salvo = 'dark';
  try { salvo = localStorage.getItem(KEY) || 'dark'; } catch (e) {}
  aplicarTema(salvo);
  if (toggle) {
    toggle.addEventListener('click', function () {
      var novo = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      aplicarTema(novo);
      try { localStorage.setItem(KEY, novo); } catch (e) {}
    });
  }
})();
