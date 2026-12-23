/* The Pet Almanac — weight-based pet food safety checker (client-side only) */
(function () {
  'use strict';
  if (!window.PET_DATA) return;

  var foods = window.PET_DATA.foods;
  var PC = window.PET_DATA.poisonControl;

  var el = {
    seg: document.getElementById('speciesSeg'),
    weight: document.getElementById('petWeight'),
    unitSeg: document.getElementById('unitSeg'),
    select: document.getElementById('foodSelect'),
    amountWrap: document.getElementById('amountField'),
    amount: document.getElementById('amountEaten'),
    amountLabel: document.getElementById('amountLabel'),
    amountHint: document.getElementById('amountHint'),
    head: document.getElementById('resultHead'),
    ico: document.getElementById('resultIco'),
    title: document.getElementById('verdictTitle'),
    food: document.getElementById('resultFood'),
    summary: document.getElementById('resultSummary'),
    metricLabel: document.getElementById('metricLabel'),
    metricMain: document.getElementById('metricMain'),
    metricSub: document.getElementById('metricSub'),
    detail: document.getElementById('foodDetail'),
    dose: document.getElementById('doseReadout'),
    actions: document.getElementById('actionList'),
    link: document.getElementById('resultLink'),
    speciesWord: document.getElementById('resultSpeciesWord')
  };
  if (!el.select) return;

  var GROUPS = ['Fruits & vegetables', 'Protein & grains', 'Pantry & treats', 'Toxic foods & sweets', 'Plants'];
  var state = { species: 'dog', unit: 'lb', food: 'grapes' };

  /* ---------- Build the food selector ---------- */
  function buildSelect() {
    var html = '';
    GROUPS.forEach(function (g) {
      var items = foods.filter(function (f) { return f.group === g && f.checker !== false; });
      if (!items.length) return;
      html += '<optgroup label="' + g.replace(/&/g, '&amp;') + '">';
      items.forEach(function (f) {
        html += '<option value="' + f.id + '">' + f.name.replace(/&/g, '&amp;') + '</option>';
      });
      html += '</optgroup>';
    });
    el.select.innerHTML = html;
  }

  /* ---------- Number helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtG(g) {
    if (!isFinite(g)) return '—';
    if (g >= 10) return Math.round(g) + ' g';
    if (g >= 1) return (Math.round(g * 10) / 10) + ' g';
    return (Math.round(g * 100) / 100) + ' g';
  }
  function singular(unit) {
    if (/ies$/.test(unit)) return unit.replace(/ies$/, 'y');
    if (/s$/.test(unit) && !/ss$/.test(unit)) return unit.replace(/s$/, '');
    return unit;
  }
  function fmtCount(n, unit) {
    if (!isFinite(n) || n <= 0) return '0 ' + unit;
    var shown, u;
    if (n >= 10) {
      shown = String(Math.round(n));
      u = unit;
    } else if (n >= 1) {
      shown = String(Math.round(n * 2) / 2);
      shown = shown.replace(/\.0$/, '');
      u = Number(shown) <= 1 ? singular(unit) : unit;
      if (Number(shown) === 0.5) { shown = '½'; u = singular(unit); }
    } else if (n >= 0.2) {
      u = singular(unit);
      shown = n >= 0.6 ? '½' : n >= 0.35 ? '⅓' : '¼';
    } else {
      u = singular(unit);
      shown = 'a small fraction of 1';
    }
    return shown + ' ' + u;
  }
  function pluralWord(species) { return species === 'dog' ? 'dogs' : 'cats'; }
  function petWord(species) { return species === 'dog' ? 'dog' : 'cat'; }

  /* ---------- Weight handling ---------- */
  function kgValue() {
    var raw = parseFloat(el.weight.value);
    if (!isFinite(raw) || raw <= 0) raw = state.unit === 'lb' ? 25 : 11.3;
    raw = Math.min(raw, state.unit === 'lb' ? 300 : 140);
    raw = Math.max(raw, state.unit === 'lb' ? 0.5 : 0.2);
    return state.unit === 'lb' ? raw * 0.45359237 : raw;
  }
  function weightText(kg) {
    var v = state.unit === 'kg' ? kg : kg / 0.45359237;
    var vTxt = v >= 10 ? Math.round(v) : Math.round(v * 10) / 10;
    var other = state.unit === 'kg' ? (kg / 0.45359237).toFixed(1) + ' lb' : kg.toFixed(1) + ' kg';
    return vTxt + ' ' + state.unit + ' (' + other + ')';
  }

  /* ---------- Portion / limit ---------- */
  function portionText(p) {
    var grams = Math.min(p.perKg * kgValue(), p.cap);
    return {
      grams: grams,
      text: fmtG(grams) + ' (≈ ' + fmtCount(grams / p.each, p.unit) + ')'
    };
  }

  /* ---------- Dose lookup ---------- */
  function doseFor(food, species) {
    if (!food.dose) return null;
    if (food.dose.dog || food.dose.cat) return food.dose[species] || null;
    return food.dose;
  }

  function render() {
    var species = state.species;
    var food = foods.filter(function (f) { return f.id === state.food; })[0] || foods[0];
    var st = food.status[species];
    var kg = kgValue();
    var wTxt = weightText(kg);
    var pet = petWord(species);
    var line = 'your ' + wTxt + ' ' + pet;

    /* --- Head --- */
    el.head.className = 'result-head ' + st;
    el.ico.textContent = st === 'safe' ? '✓' : st === 'toxic' ? '✕' : '!';
    var titleMap = {
      safe: 'Safe for ' + pluralWord(species),
      caution: 'Use caution — ' + pluralWord(species),
      toxic: 'Toxic for ' + pluralWord(species)
    };
    el.title.textContent = titleMap[st];
    el.food.textContent = food.name;
    el.summary.textContent = food.summary;

    /* --- Metric --- */
    var dose = doseFor(food, species);
    el.dose.style.display = 'none';
    el.dose.className = 'dose-readout';
    el.dose.innerHTML = '';

    if (st === 'safe' && food.portion && food.portion[species]) {
      var p = food.portion[species];
      var pt = portionText(p);
      el.metricLabel.textContent = 'Safe daily portion for ' + line;
      el.metricMain.textContent = 'Up to ' + pt.text + ' per day';
      el.metricSub.textContent = 'Based on ' + p.perKg + ' g per kg of body weight per day, with a daily cap of ' + p.cap + ' g. Keep treats under about 10% of your pet\u2019s daily calories.';
    } else if (st === 'caution') {
      var lim = food.limit && food.limit[species];
      if (lim && lim.perKg > 0) {
        var lt = portionText(lim);
        el.metricLabel.textContent = 'Daily limit for ' + line;
        el.metricMain.textContent = 'Keep it to about ' + lt.text + ' per day at most';
        el.metricSub.textContent = 'Based on ' + lim.perKg + ' g per kg of body weight per day, with a daily cap of ' + lim.cap + ' g. Less is better \u2014 this is not a food your pet needs.';
      } else {
        el.metricLabel.textContent = 'No set safe portion';
        el.metricMain.textContent = 'Best to skip it';
        el.metricSub.textContent = food.limitNote || food.catAnyNote || 'No safe portion can be recommended \u2014 ask your vet if you are unsure.';
      }
    } else if (st === 'toxic') {
      if (dose) {
        var mildG, severeG, mildTxt, severeTxt;
        if (dose.mode === 'mgkg') {
          mildG = (dose.mild * kg) / dose.mgPerG;
          severeG = (dose.severe * kg) / dose.mgPerG;
          mildTxt = fmtG(mildG) + ' (≈ ' + fmtCount(mildG / dose.pieceG, dose.pieceName) + ')';
          severeTxt = fmtG(severeG) + ' (≈ ' + fmtCount(severeG / dose.pieceG, dose.pieceName) + ')';
          el.metricLabel.textContent = 'Weight-based threshold for ' + line;
          el.metricMain.textContent = 'Mild signs can start around ' + mildTxt;
          el.metricSub.textContent = 'That is about ' + Math.round(dose.mild * kg) + ' mg for your pet (' + dose.mild + ' mg per kg). Severe signs can begin around ' + severeTxt +
            '. ' + (food.id === 'xylitol' ? 'Signs can appear within 30 minutes.' : 'Lower amounts can still cause problems \u2014 when in doubt, call your vet.');
        } else {
          mildG = dose.mild * kg;
          severeG = dose.severe * kg;
          mildTxt = fmtG(mildG) + ' (≈ ' + fmtCount(mildG / dose.pieceG, dose.pieceName) + ')';
          severeTxt = fmtG(severeG) + ' (≈ ' + fmtCount(severeG / dose.pieceG, dose.pieceName) + ')';
          el.metricLabel.textContent = 'Weight-based threshold for ' + line;
          el.metricMain.textContent = 'Mild signs are possible from about ' + mildTxt;
          el.metricSub.textContent = 'Severe signs are possible from about ' + severeTxt +
            '. Smaller amounts can still harm some pets \u2014 call your vet if you are unsure.';
        }
      } else {
        el.metricLabel.textContent = 'No safe amount';
        el.metricMain.textContent = 'Any exposure is a concern for ' + line;
        el.metricSub.textContent = (species === 'cat' && food.catAnyNote) ? food.catAnyNote :
          (species === 'dog' && food.dogAnyNote) ? food.dogAnyNote :
          (food.anyNote || 'This food is toxic to pets \u2014 call your vet or poison control right away.');
      }
    }

    /* --- Extra detail --- */
    el.detail.textContent = food.detail || '';

    /* --- Amount input for dose items --- */
    if (st === 'toxic' && dose) {
      el.amountWrap.classList.add('show');
      el.amountLabel.textContent = 'How much was eaten? (' + dose.amountUnit + ', optional)';
      el.amountHint.textContent = dose.amountHint + ' Leave blank to see the threshold for your pet\u2019s weight.';
      var amt = parseFloat(el.amount.value);
      if (isFinite(amt) && amt > 0) {
        var perKg, mild, severe, crit, unitTxt, cls, verdict;
        if (dose.mode === 'mgkg') {
          perKg = (dose.mgPerG * amt) / kg;
          mild = dose.mild; severe = dose.severe; crit = dose.critical || dose.severe;
          unitTxt = 'mg/kg';
        } else {
          perKg = amt / kg;
          mild = dose.mild; severe = dose.severe; crit = dose.severe;
          unitTxt = 'g/kg';
        }
        var shownDose = perKg >= 100 ? Math.round(perKg) : perKg >= 10 ? Math.round(perKg * 10) / 10 : Math.round(perKg * 100) / 100;
        if (perKg < mild) {
          cls = 'warn';
          verdict = 'below the usual threshold for mild signs (' + mild + ' ' + unitTxt + ') \u2014 but any amount of ' +
            food.name.toLowerCase() + ' still warrants a call to your vet, because pets vary.';
        } else if (perKg < severe) {
          cls = 'warn';
          verdict = 'above the ' + mild + ' ' + unitTxt + ' threshold where mild signs are expected. Call your vet now.';
        } else if (perKg < crit || crit === severe) {
          cls = 'toxic';
          verdict = 'above the ' + severe + ' ' + unitTxt + ' threshold for severe signs. This is an emergency \u2014 go to a vet now.';
        } else {
          cls = 'toxic';
          verdict = 'above the ' + crit + ' ' + unitTxt + ' threshold where life-threatening signs can occur. This is an emergency \u2014 go to a vet now.';
        }
        el.dose.className = 'dose-readout ' + cls;
        el.dose.style.display = 'block';
        el.dose.innerHTML = '<strong>Estimated exposure: ' + shownDose + ' ' + unitTxt + '</strong> \u2014 ' + esc(verdict);
      }
    } else {
      el.amountWrap.classList.remove('show');
    }

    /* --- Action steps --- */
    var steps;
    if (st === 'toxic') {
      steps = [
        'Remove the food and keep the packaging. Note the type, amount eaten and roughly what time.',
        'Call your vet or ASPCA Animal Poison Control at ' + PC.aspca + ' right now \u2014 even if your ' + pet + ' seems fine.',
        'Do not induce vomiting or give home remedies (milk, oil, salt) unless a vet specifically tells you to.',
        'Watch for vomiting, diarrhea, lethargy, tremors, seizures or trouble breathing. Go to an emergency vet if any appear.',
        'Bring the label, packaging or a sample with you to the clinic.'
      ];
    } else if (st === 'caution') {
      steps = [
        'Keep to the portion above \u2014 or skip it entirely if you are unsure.',
        'Watch for vomiting, diarrhea or stomach upset over the next 24 hours.',
        'Skip it for puppies, kittens, pregnant pets or pets with diabetes, pancreatitis or other health conditions unless your vet approves.',
        'If a large amount was eaten or your pet seems unwell, call your vet.'
      ];
    } else {
      steps = [
        'Serve only the portion above, as a treat \u2014 not a meal.',
        'Keep it plain: fresh or frozen, with no sugar, syrup, salt, onion, garlic or xylitol.',
        'Cut small pieces for small pets and watch while they eat.',
        'If your pet has diabetes, kidney disease or a sensitive stomach, check with your vet first.'
      ];
    }
    var lis = '';
    steps.forEach(function (s) { lis += '<li>' + esc(s) + '</li>'; });
    el.actions.innerHTML = lis;

    /* --- Links --- */
    var links = '';
    if (food.link) {
      links += '<a class="btn btn-forest btn-sm" href="' + food.link + '">Read the full guide &rarr;</a>';
    }
    links += '<a class="btn btn-secondary btn-sm" href="https://www.aspca.org/pet-care/animal-poison-control" target="_blank" rel="noopener">ASPCA Poison Control &nearr;</a>';
    el.link.innerHTML = links;

    /* --- Selector highlight --- */
    if (el.select.value !== food.id) el.select.value = food.id;
  }

  /* ---------- Events ---------- */
  el.seg.querySelectorAll('button[data-species]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.species = b.getAttribute('data-species');
      el.seg.querySelectorAll('button').forEach(function (x) {
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
      el.amount.value = '';
      render();
    });
  });

  el.unitSeg.querySelectorAll('button[data-unit]').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = b.getAttribute('data-unit');
      if (next === state.unit) return;
      var cur = parseFloat(el.weight.value);
      if (isFinite(cur) && cur > 0) {
        var kg = state.unit === 'lb' ? cur * 0.45359237 : cur;
        var converted = next === 'kg' ? kg : kg / 0.45359237;
        el.weight.value = String(Math.round(converted * 10) / 10);
      }
      state.unit = next;
      el.unitSeg.querySelectorAll('button').forEach(function (x) {
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
      render();
    });
  });

  el.weight.addEventListener('input', render);
  el.amount.addEventListener('input', render);
  el.select.addEventListener('change', function () {
    state.food = el.select.value;
    el.amount.value = '';
    render();
  });

  /* ---------- Init ---------- */
  buildSelect();
  var params = new URLSearchParams(window.location.search);
  var qFood = params.get('food');
  if (qFood) {
    var match = foods.filter(function (f) { return f.id === qFood; })[0];
    if (match) state.food = match.id;
    if (params.get('species') === 'cat') {
      state.species = 'cat';
      el.seg.querySelectorAll('button').forEach(function (x) {
        x.setAttribute('aria-pressed', x.getAttribute('data-species') === 'cat' ? 'true' : 'false');
      });
    }
  }
  el.weight.value = '25';
  render();
})();
