/* The Pet Almanac — shared site behaviour + live food safety search */
(function () {
  'use strict';

  /* Year in footers */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------------- Live safety search (hub) ---------------- */
  var input = document.getElementById('foodSearch');
  if (!input || !window.PET_DATA) return;

  var foods = window.PET_DATA.foods;
  var results = document.getElementById('searchResults');
  var clearBtn = document.getElementById('searchClear');
  var countEl = document.getElementById('searchCount');

  var LABEL = { safe: 'Safe', caution: 'Caution', toxic: 'Toxic' };
  var WORSE = { safe: 0, caution: 1, toxic: 2 };

  function norm(s) {
    return (s || '').toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function matches(food, q) {
    if (norm(food.name).indexOf(q) !== -1) return true;
    for (var i = 0; i < food.aliases.length; i++) {
      if (norm(food.aliases[i]).indexOf(q) !== -1) return true;
    }
    return false;
  }

  function score(food, q) {
    var name = norm(food.name);
    if (name === q) return 0;
    if (name.indexOf(q) === 0) return 1;
    if (name.split(/[\s&/]+/).some(function (w) { return w.indexOf(q) === 0; })) return 2;
    if (name.indexOf(q) !== -1) return 3;
    return 4;
  }

  function badgeHtml(food) {
    var d = food.status.dog, c = food.status.cat;
    if (d === c) {
      return '<span class="badge ' + d + '">' + LABEL[d] + '</span>' +
        '<span class="sr-who">dogs &amp; cats</span>';
    }
    var first = WORSE[d] >= WORSE[c] ? { who: 'Dogs', s: d } : { who: 'Cats', s: c };
    var second = WORSE[d] >= WORSE[c] ? { who: 'Cats', s: c } : { who: 'Dogs', s: d };
    return '<span class="badge ' + first.s + '">' + first.who + ': ' + LABEL[first.s] + '</span>' +
      '<span class="badge ' + second.s + '">' + second.who + ': ' + LABEL[second.s] + '</span>';
  }

  function linkFor(food) {
    return food.link ? food.link : 'food-safety-checker.html?food=' + encodeURIComponent(food.id);
  }

  function render(q) {
    var query = norm(q);
    if (!query) {
      results.classList.remove('open');
      results.innerHTML = '';
      clearBtn.classList.remove('show');
      return;
    }
    clearBtn.classList.add('show');
    var found = foods.filter(function (f) { return matches(f, query); });
    found.sort(function (a, b) { return score(a, query) - score(b, query) || a.name.localeCompare(b.name); });

    if (!found.length) {
      results.innerHTML = '<div class="search-empty">No match for &ldquo;<b>' + esc(q.trim()) +
        '</b>&rdquo; yet. Try a shorter word like <b>grape</b> or <b>lily</b>, or open the full ' +
        '<a href="food-safety-checker.html">Safety Checker</a>. When in doubt, call your vet.</div>';
      results.classList.add('open');
      return;
    }

    var shown = found.slice(0, 6);
    var html = '';
    shown.forEach(function (food) {
      html += '<a class="search-result" href="' + linkFor(food) + '" data-food="' + esc(food.id) + '">' +
        '<span class="sr-body"><span class="sr-name">' + esc(food.name) + '</span>' +
        '<span class="sr-note">' + esc(food.summary) + '</span></span>' +
        '<span class="sr-badges">' + badgeHtml(food) + '</span>' +
        '<span class="sr-go" aria-hidden="true">&rarr;</span></a>';
    });
    if (found.length > shown.length) {
      html += '<div class="search-empty" style="padding:8px 12px 4px;font-size:.8rem">Showing ' + shown.length +
        ' of ' + found.length + ' matches for &ldquo;' + esc(q.trim()) + '&rdquo; &mdash; type a few more letters to narrow it down.</div>';
    }
    results.innerHTML = html;
    results.classList.add('open');
  }

  input.addEventListener('input', function () { render(input.value); });
  input.addEventListener('focus', function () { if (input.value.trim()) render(input.value); });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.search-card')) {
      results.classList.remove('open');
    }
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      results.classList.remove('open');
      input.blur();
    } else if (e.key === 'ArrowDown') {
      var first = results.querySelector('.search-result');
      if (first) { e.preventDefault(); first.focus(); }
    }
  });
  results.addEventListener('keydown', function (e) {
    var items = Array.prototype.slice.call(results.querySelectorAll('.search-result'));
    var idx = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' && idx > -1 && items[idx + 1]) { e.preventDefault(); items[idx + 1].focus(); }
    if (e.key === 'ArrowUp' && idx > -1) {
      e.preventDefault();
      if (idx === 0) input.focus(); else items[idx - 1].focus();
    }
    if (e.key === 'Escape') { results.classList.remove('open'); input.focus(); }
  });
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      input.value = '';
      render('');
      input.focus();
    });
  }
  document.querySelectorAll('.chip[data-q]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      input.value = chip.getAttribute('data-q');
      render(input.value);
      input.focus();
      var rect = results.getBoundingClientRect();
      if (rect.bottom > window.innerHeight) {
        results.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    });
  });
  if (countEl) {
    countEl.textContent = String(foods.length);
  }
})();

/* Cloudflare Web Analytics (무료 방문자 통계) */
(function () {
  try {
    if (document.querySelector('script[data-cf-beacon]')) return;
    var s = document.createElement('script');
    s.type = 'module';
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', JSON.stringify({ token: 'ed5a7556d07b4b52bb3a72f8d33f4ff8' }));
    document.head.appendChild(s);
  } catch (e) {}
})();
