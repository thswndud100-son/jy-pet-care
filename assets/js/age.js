/* The Pet Almanac — pet human-age calculator + shareable profile card */
(function () {
  'use strict';

  var el = {
    seg: document.getElementById('petSeg'),
    name: document.getElementById('petName'),
    years: document.getElementById('petYears'),
    months: document.getElementById('petMonths'),
    sizeWrap: document.getElementById('sizeField'),
    size: document.getElementById('petSize'),
    bigNum: document.getElementById('resultHumanAge'),
    stage: document.getElementById('resultStage'),
    ageLine: document.getElementById('resultAgeLine'),
    summary: document.getElementById('resultSummary'),
    track: document.getElementById('stageTrack'),
    checklist: document.getElementById('checklist'),
    calcNote: document.getElementById('calcNote'),
    canvas: document.getElementById('profileCanvas'),
    download: document.getElementById('downloadCard'),
    share: document.getElementById('shareCard')
  };
  if (!el.canvas) return;

  var state = { species: 'dog', size: 'medium', name: '', years: 3, months: 0 };

  function stageList(species, size) {
    if (species === 'cat') {
      return [
        { key: 'kitten', label: 'Kitten', max: 1, desc: 'Rapid growth and discovery. Vaccines, parasite prevention, litter habits and play routines set the foundation for a healthy life.', list: ['Start the kitten vaccine series and deworming as your vet advises', 'Schedule spay or neuter and microchip', 'Set up litter-box and scratching routines', 'Begin flea and parasite prevention as recommended', 'Weigh monthly and feed a kitten-formula diet'] },
        { key: 'young', label: 'Young adult', max: 7, desc: 'Peak health years. Keep yearly exams, dental care and a healthy weight so good habits carry into middle age.', list: ['Yearly wellness exam and dental check', 'Keep parasite prevention and vaccines current', 'Watch body weight — indoor cats gain quickly', 'Offer daily play and vertical climbing space', 'Ask about microchip and pet insurance if not already done'] },
        { key: 'mature', label: 'Mature adult', max: 11, desc: 'Metabolic and dental changes can start now. Senior bloodwork at your yearly visit helps catch kidney and thyroid changes early.', list: ['Yearly exam with bloodwork at your vet\u2019s recommendation', 'Watch for dental disease and bad breath', 'Ask about a mature or senior diet and regular weight checks', 'Keep water intake up: a fountain or multiple bowls', 'Check for hairballs and grooming needs'] },
        { key: 'senior', label: 'Senior', max: 15, desc: 'Kidney, thyroid and blood pressure screening matter now. Twice-yearly exams help catch changes while they are easy to manage.', list: ['Twice-yearly exams with senior bloodwork and blood pressure', 'Ask about kidney, thyroid and heart screening', 'Watch for changes in thirst, litter-box habits and appetite', 'Schedule a dental evaluation if not done recently', 'Make joints easier: low-entry litter box, soft beds'] },
        { key: 'geriatric', label: 'Geriatric', max: Infinity, desc: 'Comfort and quality of life come first. Frequent checkups, gentle routines and close attention to daily habits keep your cat comfortable.', list: ['Wellness check every 3\u20136 months', 'Monitor appetite, water intake and litter-box habits daily', 'Ask your vet about quality-of-life assessments', 'Keep the environment calm and easy to navigate', 'Track medications and ask about interactions'] }
      ];
    }
    var bounds = { small: [4, 8, 11, 14], medium: [3, 7, 10, 13], large: [2, 6, 9, 12], giant: [2, 5, 7, 10] }[size];
    return [
      { key: 'puppy', label: 'Puppy', max: 1, desc: 'Rapid growth and socialization. Vaccines, deworming and training are the priorities this year.', list: ['Book the full vaccine series and deworming schedule with your vet', 'Schedule the spay or neuter conversation for the right age for your breed', 'Start puppy socialization classes before 16 weeks', 'Start flea, tick and heartworm prevention as your vet advises', 'Weigh monthly and keep the growth chart on track'] },
      { key: 'young', label: 'Young adult', max: bounds[0], desc: 'Physically mature but still full of energy. Focus on weight control, dental care, training and yearly wellness exams.', list: ['Yearly wellness exam with a dental check', 'Keep heartworm, flea and tick prevention going all year', 'Check body condition score and adjust portions', 'Discuss spay or neuter and microchip if not done yet', 'Refresh training and provide daily exercise and enrichment'] },
      { key: 'adult', label: 'Adult', max: bounds[1], desc: 'Prime years. Watch weight, teeth and joints, and keep up annual exams and bloodwork as your vet recommends.', list: ['Yearly wellness exam and dental cleaning as recommended', 'Ask about baseline bloodwork and urine testing', 'Watch weight and joint health; adjust food to activity level', 'Keep parasite prevention up to date', 'Check ears, skin and nails monthly at home'] },
      { key: 'mature', label: 'Mature adult', max: bounds[2], desc: 'Early aging signs can appear. Twice-yearly exams and senior bloodwork help catch problems early.', list: ['Twice-yearly wellness exams with senior bloodwork', 'Ask about joint and mobility screening', 'Watch for changes in thirst, urination, appetite and energy', 'Schedule a dental check or cleaning if needed', 'Review diet for age-appropriate calories and nutrients'] },
      { key: 'senior', label: 'Senior', max: bounds[3], desc: 'Slower joints, dental issues and organ changes become more common. Ask about pain screening and gentle, regular exercise.', list: ['Twice-yearly exams with blood pressure and full bloodwork', 'Ask about pain screening and joint support', 'Discuss kidney, liver, heart and thyroid screening', 'Adjust exercise to gentle, regular walks', 'Keep the home easy to navigate: rugs, ramps, soft bedding'] },
      { key: 'geriatric', label: 'Geriatric', max: Infinity, desc: 'Comfort and quality of life come first. Frequent checkups, gentle routines and soft bedding keep your dog comfortable.', list: ['Wellness check every 3\u20136 months', 'Monitor appetite, water intake and bathroom habits daily', 'Ask about quality-of-life and comfort assessments', 'Keep a list of medications and ask about interactions', 'Provide soft bedding, easy access to food and water, and gentle routines'] }
    ];
  }

  function ageInYears() {
    var y = parseFloat(el.years.value);
    var m = parseFloat(el.months.value);
    if (!isFinite(y) || y < 0) y = 0;
    if (!isFinite(m) || m < 0) m = 0;
    if (m > 11) { y += Math.floor(m / 12); m = m % 12; }
    y = Math.min(y, 30);
    return { y: Math.floor(y), m: Math.round(m), total: y + m / 12 };
  }

  function humanAge(species, size, age) {
    if (age <= 1) return 15 * age;
    if (age <= 2) return 15 + (age - 1) * 9;
    var rate = species === 'cat' ? 4 : ({ small: 4, medium: 5, large: 6, giant: 7 })[size];
    return 24 + (age - 2) * rate;
  }

  function ageText(a) {
    var parts = [];
    if (a.y > 0) parts.push(a.y + (a.y === 1 ? ' year' : ' years'));
    if (a.m > 0) parts.push(a.m + (a.m === 1 ? ' month' : ' months'));
    if (!parts.length) parts.push('under 1 month');
    return parts.join(' ');
  }

  function currentStage() {
    var list = stageList(state.species, state.size);
    var age = ageInYears().total;
    for (var i = 0; i < list.length; i++) {
      if (age < list[i].max) return { list: list, idx: i, stage: list[i] };
    }
    return { list: list, idx: list.length - 1, stage: list[list.length - 1] };
  }

  function sizeLabel() {
    if (state.species === 'cat') return '';
    return { small: 'Small dog (under 20 lb)', medium: 'Medium dog (20\u201350 lb)', large: 'Large dog (50\u201390 lb)', giant: 'Giant dog (90+ lb)' }[state.size];
  }

  /* ---------------- Render text result ---------------- */
  function render() {
    var a = ageInYears();
    var human = Math.max(1, Math.round(humanAge(state.species, state.size, Math.max(a.total, 1 / 12))));
    var cur = currentStage();

    el.bigNum.textContent = String(human);
    el.stage.textContent = cur.stage.label;
    el.ageLine.textContent = ageText(a) + ' old \u00b7 ' + (state.species === 'cat' ? 'Cat' : sizeLabel());
    el.summary.textContent = cur.stage.desc;

    var track = '';
    cur.list.forEach(function (s, i) {
      var cls = i < cur.idx ? 'done' : i === cur.idx ? 'active' : '';
      track += '<div class="stage-step ' + cls + '"><div class="bar"></div>' + s.label + '</div>';
    });
    el.track.innerHTML = track;
    el.track.style.gridTemplateColumns = 'repeat(' + cur.list.length + ', 1fr)';

    var listHtml = '';
    cur.stage.list.forEach(function (item) {
      listHtml += '<li><span class="box" aria-hidden="true"></span><span>' + item + '</span></li>';
    });
    el.checklist.innerHTML = listHtml;
    el.checklist.querySelectorAll('li').forEach(function (li) {
      li.addEventListener('click', function () {
        li.classList.toggle('checked');
        li.querySelector('.box').textContent = li.classList.contains('checked') ? '✓' : '';
      });
    });

    if (el.calcNote) {
      el.calcNote.textContent = state.species === 'cat'
        ? 'How we calculate: the first cat year ≈ 15 human years, the second ≈ +9, then about +4 human years for each year after that.'
        : 'How we calculate: the first year ≈ 15 human years, the second ≈ +9, then +' + ({ small: 4, medium: 5, large: 6, giant: 7 })[state.size] + ' human years for each year after that for a ' + ({ small: 'small', medium: 'medium', large: 'large', giant: 'giant' })[state.size] + ' dog.';
    }

    drawCard(human, cur.stage, a);
    updateShare();
  }

  /* ---------------- Canvas profile card ---------------- */
  var heroImg = new Image();
  var heroReady = false;
  heroImg.onload = function () { heroReady = true; drawCard(); };
  heroImg.src = 'assets/img/hero.webp';

  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawPaw(ctx, cx, cy, s, color) {
    ctx.save();
    ctx.fillStyle = color;
    // main pad
    ctx.beginPath();
    ctx.ellipse(cx, cy + s * 0.28, s * 0.62, s * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // toes
    var toes = [[-0.68, -0.22, -0.35], [-0.25, -0.62, -0.12], [0.25, -0.62, 0.12], [0.68, -0.22, 0.35]];
    toes.forEach(function (t) {
      ctx.beginPath();
      ctx.ellipse(cx + t[0] * s, cy + t[1] * s, s * 0.22, s * 0.3, t[2], 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function setFont(ctx, weight, size, family, italic) {
    ctx.font = (italic ? 'italic ' : '') + weight + ' ' + size + 'px "' + family + '"';
  }

  function drawCard(humanOpt, stageOpt, ageOpt) {
    var canvas = el.canvas;
    var ctx = canvas.getContext('2d');
    var W = canvas.width, H = canvas.height;
    var a = ageInYears();
    var cur = currentStage();
    var human = humanOpt || Math.max(1, Math.round(humanAge(state.species, state.size, Math.max(a.total, 1 / 12))));
    var stage = stageOpt || cur.stage;
    var petName = (state.name || '').trim() || (state.species === 'cat' ? 'My Cat' : 'My Dog');

    ctx.clearRect(0, 0, W, H);
    // background
    ctx.fillStyle = '#FAF7F2';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(143,174,155,.20)';
    ctx.beginPath(); ctx.arc(1010, 90, 270, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(217,107,67,.12)';
    ctx.beginPath(); ctx.arc(40, 1310, 230, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(30,77,69,.05)';
    ctx.beginPath(); ctx.arc(130, 420, 150, 0, Math.PI * 2); ctx.fill();

    // border
    ctx.strokeStyle = '#1E4D45';
    ctx.lineWidth = 4;
    rr(ctx, 28, 28, W - 56, H - 56, 46);
    ctx.stroke();

    // brand header
    setFont(ctx, 700, 27, 'DM Sans', false);
    try { ctx.letterSpacing = '8px'; } catch (e) {}
    var brand = 'THE PET ALMANAC';
    var bw = ctx.measureText(brand).width;
    var bx = W / 2 - (bw + 30) / 2;
    drawPaw(ctx, bx - 6, 84, 19, '#D96B43');
    ctx.fillStyle = '#1E4D45';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(brand, bx + 30, 86);
    try { ctx.letterSpacing = '0px'; } catch (e) {}

    // hero illustration
    var ix = 90, iy = 140, iw = 900, ih = 500;
    ctx.save();
    rr(ctx, ix, iy, iw, ih, 34);
    ctx.clip();
    if (heroReady) {
      var sRatio = Math.max(iw / heroImg.width, ih / heroImg.height);
      var sw = iw / sRatio, sh = ih / sRatio;
      var sx = (heroImg.width - sw) / 2, sy = (heroImg.height - sh) * 0.42;
      ctx.drawImage(heroImg, sx, sy, sw, sh, ix, iy, iw, ih);
    } else {
      ctx.fillStyle = '#F3EDE3';
      ctx.fillRect(ix, iy, iw, ih);
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(216,204,186,.9)';
    ctx.lineWidth = 2;
    rr(ctx, ix, iy, iw, ih, 34);
    ctx.stroke();

    // species pill over the image
    var pillTxt = (state.species === 'dog' ? 'DOG' : 'CAT') + ' \u00b7 ' + stage.label.toUpperCase();
    setFont(ctx, 700, 26, 'DM Sans', false);
    try { ctx.letterSpacing = '3px'; } catch (e) {}
    var pw = ctx.measureText(pillTxt).width + 52;
    ctx.fillStyle = '#1E4D45';
    rr(ctx, ix + 28, iy + ih - 82, pw, 56, 28);
    ctx.fill();
    ctx.fillStyle = '#FAF7F2';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(pillTxt, ix + 28 + 26, iy + ih - 82 + 30);
    try { ctx.letterSpacing = '0px'; } catch (e) {}

    // pet name
    var nameSize = 96;
    setFont(ctx, 700, nameSize, 'Fraunces', false);
    while (ctx.measureText(petName).width > 900 && nameSize > 48) {
      nameSize -= 4;
      setFont(ctx, 700, nameSize, 'Fraunces', false);
    }
    ctx.fillStyle = '#143730';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(petName, 90, 752);

    // age sub-line
    setFont(ctx, 500, 34, 'DM Sans', false);
    ctx.fillStyle = '#55605A';
    var sub = ageText(a) + ' old \u00b7 ' + (state.species === 'cat' ? 'Cat' : sizeLabel());
    ctx.fillText(sub, 92, 812);

    // dashed divider
    ctx.save();
    ctx.strokeStyle = '#D8CCBA';
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 12]);
    ctx.beginPath(); ctx.moveTo(90, 856); ctx.lineTo(990, 856); ctx.stroke();
    ctx.restore();

    // big human age
    var numTxt = String(human);
    var numSize = numTxt.length >= 3 ? 205 : 255;
    setFont(ctx, 800, numSize, 'Fraunces', false);
    ctx.fillStyle = '#D96B43';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(numTxt, 84, 1128);
    var numW = ctx.measureText(numTxt).width;

    // right block
    var rx = 84 + numW + 46;
    if (rx > 640) rx = 640;
    setFont(ctx, 700, 28, 'DM Sans', false);
    try { ctx.letterSpacing = '5px'; } catch (e) {}
    ctx.fillStyle = '#B4522E';
    ctx.fillText('HUMAN YEARS', rx, 972);
    try { ctx.letterSpacing = '0px'; } catch (e) {}
    setFont(ctx, 700, 22, 'DM Sans', false);
    try { ctx.letterSpacing = '4px'; } catch (e) {}
    ctx.fillStyle = '#77807A';
    ctx.fillText('LIFE STAGE', rx, 1032);
    try { ctx.letterSpacing = '0px'; } catch (e) {}
    var stSize = 62;
    setFont(ctx, 600, stSize, 'Fraunces', false);
    while (ctx.measureText(stage.label).width > 990 - rx && stSize > 36) {
      stSize -= 3;
      setFont(ctx, 600, stSize, 'Fraunces', false);
    }
    ctx.fillStyle = '#1E4D45';
    ctx.fillText(stage.label, rx, 1104);

    // bottom divider
    ctx.save();
    ctx.strokeStyle = '#D8CCBA';
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 12]);
    ctx.beginPath(); ctx.moveTo(90, 1174); ctx.lineTo(990, 1174); ctx.stroke();
    ctx.restore();

    // footer
    drawPaw(ctx, 108, 1234, 17, '#1E4D45');
    setFont(ctx, 700, 29, 'DM Sans', false);
    ctx.fillStyle = '#1E4D45';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('pet.jyplaygame.com', 136, 1236);
    setFont(ctx, 500, 24, 'DM Sans', false);
    ctx.fillStyle = '#77807A';
    ctx.textAlign = 'right';
    ctx.fillText('Last reviewed: December 2026', 990, 1236);
    setFont(ctx, 400, 23, 'DM Sans', false);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#8B948E';
    ctx.fillText('General guide only \u2014 not veterinary advice. Always follow your vet\u2019s advice.', 92, 1282);
  }

  /* ---------------- Download / share ---------------- */
  function cardBlob() {
    return new Promise(function (resolve) {
      el.canvas.toBlob(function (blob) { resolve(blob); }, 'image/png');
    });
  }
  var canShareFile = false;
  function updateShare() {
    if (!el.share || !navigator.canShare) { canShareFile = false; return; }
    cardBlob().then(function (blob) {
      try {
        var file = new File([blob], 'pet-profile.png', { type: 'image/png' });
        canShareFile = navigator.canShare({ files: [file] });
      } catch (e) { canShareFile = false; }
      el.share.style.display = canShareFile ? '' : 'none';
    });
  }

  el.download.addEventListener('click', function () {
    var name = ((state.name || '').trim() || (state.species === 'cat' ? 'cat' : 'dog')).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    cardBlob().then(function (blob) {
      if (!blob) return;
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'pet-almanac-' + (name || 'profile') + '.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    });
  });

  if (el.share) {
    el.share.addEventListener('click', function () {
      var petName = (state.name || '').trim() || (state.species === 'cat' ? 'My Cat' : 'My Dog');
      cardBlob().then(function (blob) {
        var file = new File([blob], 'pet-profile.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: petName + '\u2019s pet profile card', text: petName + ' human-age card from The Pet Almanac' }).catch(function () {});
        }
      });
    });
  }

  /* ---------------- Events ---------------- */
  el.seg.querySelectorAll('button[data-species]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.species = b.getAttribute('data-species');
      el.seg.querySelectorAll('button').forEach(function (x) {
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
      el.sizeWrap.style.display = state.species === 'dog' ? '' : 'none';
      render();
    });
  });
  el.name.addEventListener('input', function () {
    state.name = el.name.value.slice(0, 28);
    render();
  });
  if (el.size) {
    el.size.addEventListener('change', function () {
      state.size = el.size.value;
      render();
    });
  }
  el.years.addEventListener('input', render);
  el.months.addEventListener('input', render);

  /* ---------------- Init ---------------- */
  state.species = 'dog';
  state.size = el.size ? el.size.value : 'medium';
  el.sizeWrap.style.display = '';
  if (document.fonts && document.fonts.load) {
    Promise.all([
      document.fonts.load('700 92px "Fraunces"'),
      document.fonts.load('600 62px "Fraunces"'),
      document.fonts.load('800 255px "Fraunces"'),
      document.fonts.load('700 27px "DM Sans"'),
      document.fonts.load('500 34px "DM Sans"')
    ]).catch(function () {}).then(function () { render(); });
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { render(); });
  }
  render();
})();
