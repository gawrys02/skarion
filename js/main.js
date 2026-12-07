// Menu mobilne i wysyłka formularza (Formspree lub zgodna usługa). Bez bibliotek.
(function () {
  document.documentElement.classList.remove('no-js');


  // Pojawianie się treści przy przewijaniu. Elementy widoczne od razu po wczytaniu zostają bez zmian.
  var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !rm) {
    var sel = '.sec__head, .scope, .blogos > li, .minor, .about__text, .layers, .where__text, .where__fig, .svc > *, .ph--wide, .cases > li, .steps > li, .who > li, .contact__info, .form, .foot__grid > *';
    var vh = window.innerHeight;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) {
      if (el.getBoundingClientRect().top < vh) return;
      var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      if (/^(LI)$/.test(el.tagName) || el.parentElement.classList.contains('svc') || el.parentElement.classList.contains('foot__grid')) el.style.setProperty('--rv-d', Math.min(sib, 5) * 80 + 'ms');
      el.classList.add('rv');
      io.observe(el);
    });
  }

  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }
    });
  }

  var form = document.getElementById('zgloszenie');
  if (!form || !window.fetch) return;
  var status = form.querySelector('.form-status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var submit = form.querySelector('button[type=submit]');
    submit.disabled = true;
    status.className = 'form-status';
    status.textContent = 'Wysyłanie…';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset();
        status.className = 'form-status ok';
        status.textContent = 'Zgłoszenie wysłane. Oddzwonimy, żeby ustalić termin.';
      })
      .catch(function () {
        status.className = 'form-status err';
        status.textContent = 'Nie udało się wysłać formularza. Prosimy o telefon.';
      })
      .then(function () { submit.disabled = false; });
  });
})();
