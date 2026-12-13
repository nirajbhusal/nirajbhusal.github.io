/* nirajbhusal.com.np
   Small, dependency-free behaviour. The page reads fine without it:
   with scripts off, every section is shown one after another. */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function all(sel, el) {
    return Array.prototype.slice.call((el || doc).querySelectorAll(sel));
  }

  /* ---------------------------------------------------------------- theme */
  all('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('nb-theme', next);
      } catch (e) {
        /* storage can be blocked; the choice then lasts for this visit */
      }
    });
  });

  /* ----------------------------------------------------------------- tabs */
  var tabs = all('[data-tab]');
  var panels = all('.panel');

  function panelFor(id) {
    var el = id && doc.getElementById(id);
    if (!el) return null;
    return { panel: el.closest('.panel'), target: el };
  }

  function show(panelId, focus) {
    panels.forEach(function (p) {
      p.classList.toggle('is-active', p.id === panelId);
    });
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-tab') === panelId;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.setAttribute('tabindex', on ? '0' : '-1');
    });
    if (focus) {
      var p = doc.getElementById(panelId);
      if (p) p.focus({ preventScroll: true });
    }
  }

  function setHash(id) {
    try {
      history.replaceState(null, '', '#' + id);
    } catch (e) {
      /* some embedded viewers do not allow it; the tab still switches */
    }
  }

  /** Open the tab that holds `id`, then bring `id` into view. */
  function go(id, opts) {
    var found = panelFor(id);
    if (!found || !found.panel) return false;
    show(found.panel.id, opts && opts.focus);
    if (!opts || opts.hash !== false) setHash(id);
    var nav = doc.querySelector('.tabs');
    var isPanel = found.target === found.panel;
    var top;
    if (isPanel) {
      // Only pull the page up if the reader has scrolled past the tab bar.
      var sentinel = doc.querySelector('.tabs-sentinel');
      var navTop = sentinel ? sentinel.getBoundingClientRect().top + window.pageYOffset : 0;
      if (window.pageYOffset <= navTop) return true;
      top = navTop;
    } else {
      top = found.target.getBoundingClientRect().top + window.pageYOffset - (nav ? nav.offsetHeight : 0) - 16;
    }
    window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? 'auto' : 'smooth' });
    return true;
  }

  if (tabs.length && panels.length) {
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function (ev) {
        ev.preventDefault();
        go(tab.getAttribute('data-tab'));
      });
      tab.addEventListener('keydown', function (ev) {
        var to = null;
        if (ev.key === 'ArrowRight') to = tabs[(i + 1) % tabs.length];
        if (ev.key === 'ArrowLeft') to = tabs[(i - 1 + tabs.length) % tabs.length];
        if (ev.key === 'Home') to = tabs[0];
        if (ev.key === 'End') to = tabs[tabs.length - 1];
        if (!to) return;
        ev.preventDefault();
        to.focus();
        go(to.getAttribute('data-tab'));
      });
    });

    // Links inside the page that point at a tab or at a heading inside one.
    doc.addEventListener('click', function (ev) {
      var link = ev.target.closest && ev.target.closest('a[href^="#"]');
      if (!link || link.hasAttribute('data-tab')) return;
      var id = link.getAttribute('href').slice(1);
      if (id === 'top' || id === 'main' || !id) return;
      if (go(id)) ev.preventDefault();
    });

    window.addEventListener('hashchange', function () {
      go(location.hash.slice(1), { hash: false });
    });

    var first = location.hash.slice(1);
    if (!first || !go(first, { hash: false })) show('about');
  }

  /* ------------------------------------------------------ sticky tab bar */
  var nav = doc.querySelector('.tabs');
  var sentinel = doc.querySelector('.tabs-sentinel');
  if (nav && sentinel && 'IntersectionObserver' in window) {
    new IntersectionObserver(
      function (entries) {
        var stuck = !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0;
        nav.classList.toggle('is-stuck', stuck);
        var mini = nav.querySelector('.mini-id');
        if (mini && !doc.body.classList.contains('subpage')) mini.setAttribute('tabindex', stuck ? '0' : '-1');
      },
      { threshold: 0 }
    ).observe(sentinel);
  }

  /* -------------------------------------------------------- rotating role */
  var rot = doc.querySelector('.rot[data-roles]');
  if (rot && !reduceMotion) {
    var roles = [];
    try {
      roles = JSON.parse(rot.getAttribute('data-roles')) || [];
    } catch (e) {
      roles = [];
    }
    if (roles.length > 1) {
      var r = 0;
      var n = roles[0].length;
      var erasing = true;
      var tick = function () {
        if (erasing) {
          n -= 1;
          if (n <= 0) {
            erasing = false;
            r = (r + 1) % roles.length;
            n = 0;
          }
        } else {
          n += 1;
        }
        rot.textContent = roles[r].slice(0, n);
        var done = !erasing && n >= roles[r].length;
        if (done) erasing = true;
        setTimeout(tick, done ? 2200 : erasing ? 28 : n === 0 ? 300 : 55);
      };
      setTimeout(tick, 2600);
    }
  }

  /* ------------------------------------------- Kathmandu clock and meters */
  var timeEls = all('[data-ktm-time]');
  var clockEls = all('[data-ktm-clock]');
  var meters = all('[data-meter]');

  function kathmanduNow() {
    // Nepal Time is UTC+5:45 all year, with no daylight saving.
    var now = new Date();
    return new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 345 * 60000);
  }
  function two(x) {
    return (x < 10 ? '0' : '') + x;
  }
  function updateClock() {
    var k = kathmanduNow();
    var h = k.getHours();
    var text = ((h + 11) % 12) + 1 + ':' + two(k.getMinutes()) + ' ' + (h < 12 ? 'AM' : 'PM');
    timeEls.forEach(function (el) {
      el.textContent = text;
    });
    clockEls.forEach(function (el) {
      el.textContent = text + ' NPT';
    });
    var startOfYear = new Date(k.getFullYear(), 0, 1);
    var endOfYear = new Date(k.getFullYear() + 1, 0, 1);
    var year = (k - startOfYear) / (endOfYear - startOfYear);
    var day = (h * 3600 + k.getMinutes() * 60 + k.getSeconds()) / 86400;
    meters.forEach(function (m) {
      var isYear = m.getAttribute('data-meter') === 'year';
      var v = isYear ? year : day;
      var label = m.querySelector('[data-meter-value]');
      var fill = m.querySelector('[data-meter-fill]');
      if (label) label.textContent = (isYear ? k.getFullYear() + ' · ' : '') + (v * 100).toFixed(isYear ? 1 : 0) + '%';
      if (fill) fill.style.width = (v * 100).toFixed(2) + '%';
    });
  }
  if (timeEls.length || clockEls.length || meters.length) {
    updateClock();
    setInterval(updateClock, 15000);
  }

  /* ------------------------------------------------------------- counters */
  var counters = all('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          io.unobserve(el);
          var end = parseInt(el.getAttribute('data-count'), 10) || 0;
          var t0 = null;
          var step = function (ts) {
            if (t0 === null) t0 = ts;
            var k = Math.min(1, (ts - t0) / 900);
            el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
            if (k < 1) requestAnimationFrame(step);
          };
          el.textContent = '0';
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach(function (el) {
      io.observe(el);
    });
  }

  /* --------------------------------------------------------- work filters */
  var filters = all('[data-filter]');
  var works = all('.work[data-kind]');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var kind = btn.getAttribute('data-filter');
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      works.forEach(function (w) {
        w.hidden = !(kind === 'all' || w.getAttribute('data-kind') === kind);
      });
    });
  });

  /* ------------------------------------------------------ long lists fold */
  all('[data-limit]').forEach(function (list) {
    var limit = parseInt(list.getAttribute('data-limit'), 10);
    var items = Array.prototype.slice.call(list.children);
    if (!limit || items.length <= limit) return;
    items.slice(limit).forEach(function (li) {
      li.hidden = true;
    });
    var btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'btn more-btn';
    btn.textContent = list.getAttribute('data-more-label') || 'Show all';
    btn.addEventListener('click', function () {
      items.forEach(function (li) {
        li.hidden = false;
      });
      btn.remove();
      if (items[limit]) {
        var a = items[limit].querySelector('a, button');
        if (a) a.focus({ preventScroll: true });
      }
    });
    var holder = doc.createElement('p');
    holder.style.textAlign = 'center';
    holder.style.marginTop = '16px';
    holder.appendChild(btn);
    list.parentNode.insertBefore(holder, list.nextSibling);
  });

  /* ---------------------------------------------------------------- print */
  all('[data-print]').forEach(function (btn) {
    var framed = false;
    try {
      framed = window.self !== window.top;
    } catch (e) {
      framed = true;
    }
    if (framed || typeof window.print !== 'function') return;
    btn.hidden = false;
    btn.addEventListener('click', function () {
      window.print();
    });
  });
})();
