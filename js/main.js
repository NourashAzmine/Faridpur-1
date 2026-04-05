/* ============================================================
   MAIN JAVASCRIPT — Faridpur-1 Portal (v2)
   Scroll-to-top • Reveal animations • Tab switching • Search
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {

  /* ===== SCROLL TO TOP BUTTON ===== */
  var btn = document.createElement('button');
  btn.innerHTML = '&#9650;';
  btn.setAttribute('aria-label', 'উপরে যান');
  btn.className = 'scroll-top-btn';
  btn.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.body.appendChild(btn);

  window.addEventListener('scroll', function () {
    btn.style.display = window.scrollY > 350 ? 'flex' : 'none';
  });

  /* ===== REVEAL ON SCROLL (Intersection Observer) ===== */
  var selector = '.school-card,.crop-card,.place-card,.s-card,.feat-service,.feat-box,.union-card,.place-card,.alert-strip,.feat-box,.blink-card,.news-item,.dev-item,.famous-card,.person-item,.exam-card,.timeline-item,.season-item,.quick-link,.quick-service';
  var toReveal = document.querySelectorAll(selector);
  if (toReveal.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });

    toReveal.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 4) * 0.06 + 's';
      observer.observe(el);
    });
  } else {
    toReveal.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ===== TAB SWITCHING (scoped per row) ===== */
  document.querySelectorAll('.tab-row').forEach(function (row) {
    row.addEventListener('click', function (e) {
      var tab = e.target.closest('.tab');
      if (!tab) return;
      row.querySelectorAll('.tab').forEach(function (t) { t.classList.remove('on'); });
      tab.classList.add('on');
    });
  });

  /* ===== BLOOD TYPE SELECTOR (index.html) ===== */
  document.querySelectorAll('.blood-types').forEach(function (group) {
    group.addEventListener('click', function (e) {
      var bt = e.target.closest('.bt');
      if (!bt) return;
      group.querySelectorAll('.bt').forEach(function (b) { b.classList.remove('sel'); });
      bt.classList.add('sel');
    });
  });

  /* ===== SEARCH FILTER (cards, service items, etc.) ===== */
  document.querySelectorAll('.search-input[data-filter]').forEach(function (input) {
    var sel = input.getAttribute('data-filter');
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      document.querySelectorAll(sel).forEach(function (card) {
        var text = card.textContent.toLowerCase();
        card.style.display = text.indexOf(q) !== -1 ? '' : 'none';
      });
    });
  });

  /* ===== COMPARISON BARS — animate width on scroll ===== */
  var bars = document.querySelectorAll('.compare-fill');
  if (bars.length && 'IntersectionObserver' in window) {
    var barObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var w = entry.target.style.width;
          entry.target.style.width = '0';
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              entry.target.style.width = w;
            });
          });
          barObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    bars.forEach(function (el) { barObserver.observe(el); });
  }

  /* ===== TICKER PAUSE ON HOVER ===== */
  document.querySelectorAll('.ticker').forEach(function (ticker) {
    var scroller = ticker.querySelector('.ticker-scroll');
    if (!scroller) return;
    ticker.addEventListener('mouseenter', function () { scroller.style.animationPlayState = 'paused'; });
    ticker.addEventListener('mouseleave', function () { scroller.style.animationPlayState = 'running'; });
  });

  /* ===== SEC HEAD LINE ACCENT (common.css ::after) ===== */
  document.querySelectorAll('.sec-head').forEach(function (el) { el.style.overflow = 'visible'; });

});
