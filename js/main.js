/* =========================================================
   SCZ SOFT — Interacciones
   ========================================================= */
(function () {
  'use strict';

  /* ---- WhatsApp: única fuente de verdad del número ---- */
  var WA_NUMBER = '59168761761';

  function waLink(text) {
    return 'https://wa.me/' + WA_NUMBER + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  // Se simula un clic en un enlace en lugar de usar window.open: con 'noopener'
  // window.open devuelve null aunque haya abierto la pestaña, y eso disparaba
  // un falso respaldo que además recargaba la página actual.
  function openWa(text) {
    var a = document.createElement('a');
    a.href = waLink(text);
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  // Cada [data-wa] ya trae un href a wa.me que funciona sin JS;
  // aquí solo le añadimos el mensaje prellenado.
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    el.setAttribute('href', waLink(el.getAttribute('data-wa')));
  });

  /* ---- Navbar: reducir + blur al hacer scroll ---- */
  var navbar = document.getElementById('navbar');
  var toTop = document.getElementById('toTop');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    navbar.classList.toggle('scrolled', y > 20);
    toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Menú móvil ---- */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');

  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });

  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---- Reveal on scroll (IntersectionObserver) ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(function (el, i) {
      // pequeño stagger para grupos
      el.style.transitionDelay = (i % 6) * 55 + 'ms';
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- Filtros de portafolio ---- */
  var filterBtns = document.querySelectorAll('.filter');
  var projects = document.querySelectorAll('.project');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.getAttribute('data-filter');
      projects.forEach(function (p) {
        var cats = (p.getAttribute('data-cat') || '').split(/\s+/);
        var show = f === 'all' || cats.indexOf(f) !== -1;
        p.classList.toggle('hide', !show);
      });
    });
  });

  /* ---- Formulario de contacto → WhatsApp ---- */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nombre = form.nombre.value.trim();
      var empresa = form.empresa.value.trim();
      var correo = form.correo.value.trim();
      var telefono = form.telefono.value.trim();
      var mensaje = form.mensaje.value.trim();
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

      if (!nombre || !emailOk || !mensaje) {
        note.style.color = '#d9534f';
        note.textContent = 'Por favor completa nombre, un correo válido y tu mensaje.';
        return;
      }

      var lineas = ['Hola SCZ SOFT, quiero solicitar una cotización.', ''];
      lineas.push('*Nombre:* ' + nombre);
      if (empresa) lineas.push('*Empresa:* ' + empresa);
      lineas.push('*Correo:* ' + correo);
      if (telefono) lineas.push('*Teléfono:* ' + telefono);
      lineas.push('', '*Consulta:*', mensaje);

      openWa(lineas.join('\n'));

      note.style.color = '';
      note.textContent = 'Abriendo WhatsApp con tu consulta…';
      form.reset();
      setTimeout(function () { note.textContent = ''; }, 6000);
    });
  }

  /* ---- Año dinámico en footer ---- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
