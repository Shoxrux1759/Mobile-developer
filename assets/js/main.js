/* Portfolio — interaktivlik va animatsiyalar */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const icon = (n, cls) => `<svg class="icon ${cls || ''}"><use href="#i-${n}"/></svg>`;

  let lang = 'en';
  try { lang = localStorage.getItem('pf_lang') || ((navigator.language || '').toLowerCase().startsWith('uz') ? 'uz' : 'en'); } catch (_) { /* */ }
  if (!PF.i18n[lang]) lang = 'en';
  const t = (k) => (PF.i18n[lang] && PF.i18n[lang][k]) || PF.i18n.en[k] || k;
  const L = (o) => (o && (o[lang] || o.en)) || '';

  /* ---------------- i18n ---------------- */
  function applyLang() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); }); // faqat o'zimizning statik matnlar
    $$('.lang button').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
    renderSkills(); renderTimeline(); renderProjects(); renderCerts();
    typer.reset();
  }
  $$('.lang button').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem('pf_lang', lang); } catch (_) { /* */ }
    applyLang();
    stagger();
    observeReveals();
  }));

  /* ---------------- Preloader ---------------- */
  window.addEventListener('load', () => {
    setTimeout(() => { $('#preloader').classList.add('done'); document.body.classList.remove('locked'); }, reduce ? 0 : 900);
  });
  setTimeout(() => { $('#preloader').classList.add('done'); document.body.classList.remove('locked'); }, 3500);

  /* ---------------- Navbar, progress, active link ---------------- */
  const nav = $('#nav'), prog = $('#progress'), toTop = $('#to-top');
  const sections = ['about', 'skills', 'experience', 'projects', 'security', 'certificates', 'contact'].map((id) => document.getElementById(id));
  let ticking = false;
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('scrolled', y > 20);
    prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    toTop.classList.toggle('show', y > 700);
    let cur = '';
    sections.forEach((s) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = s.id; });
    $$('.nav-links a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
    ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  const burger = $('#burger');
  burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  $$('.nav-links a').forEach((a) => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));

  /* ---------------- Typed roles ---------------- */
  const typer = (() => {
    const el = $('#typed'); let i = 0, j = 0, del = false, timer = null;
    function tick() {
      const words = PF.roles[lang] || PF.roles.en, w = words[i % words.length];
      j += del ? -1 : 1;
      el.textContent = w.slice(0, j);
      let d = del ? 38 : 75;
      if (!del && j === w.length) { del = true; d = 1700; }
      else if (del && j === 0) { del = false; i++; d = 350; }
      timer = setTimeout(tick, d);
    }
    return {
      reset() {
        clearTimeout(timer); i = 0; j = 0; del = false;
        if (reduce) { el.textContent = (PF.roles[lang] || PF.roles.en)[0]; return; }
        tick();
      }
    };
  })();

  /* ---------------- Terminal ---------------- */
  function runTerminal() {
    const el = $('#term');
    const lines = [
      ['p', '$ ', 'c', 'whoami'],
      ['o', 'shoxrux — android developer & security specialist'],
      ['p', '$ ', 'c', 'cat skills.txt'],
      ['k', 'dev   ', 'o', 'kotlin · java · php api · mysql · figma'],
      ['k', 'sec   ', 'o', 'linux · windows · networking · osint'],
      ['k', 'appsec', 'o', ' web pentest (owasp top 10) · mobile pentest'],
      ['p', '$ ', 'c', 'ls certificates/'],
      ['o', 'najot-talim_cybersecurity  cisco_ethical-hacker  opswat_ocfa'],
      ['p', '$ ', 'c', 'nmap -sV lab.local   # practice lab only'],
      ['o', 'PORT    STATE SERVICE'],
      ['o', '22/tcp  open  ssh'],
      ['o', '443/tcp open  https'],
      ['p', '$ ', 'c', 'echo $STATUS'],
      ['p', 'ready_to_build_secure_apps']
    ];
    const html = (ln) => { let s = ''; for (let k = 0; k < ln.length; k += 2) s += `<span class="${ln[k]}">${esc(ln[k + 1])}</span>`; return s; };
    if (reduce) { el.innerHTML = lines.map(html).join('\n'); return; }
    let li = 0, ci = 0, out = '';
    const typeLine = () => {
      if (li >= lines.length) { el.innerHTML = out + '<span class="cur"></span>'; return; }
      const ln = lines[li], full = ln.filter((_, k) => k % 2).join('');
      const isCmd = ln[0] === 'p' && ln[2] === 'c';
      if (isCmd && ci < full.length) {
        ci++;
        let rest = ci, partial = [];
        for (let k = 0; k < ln.length; k += 2) { const seg = ln[k + 1].slice(0, Math.max(0, rest)); rest -= ln[k + 1].length; partial.push(ln[k], seg); }
        el.innerHTML = out + html(partial) + '<span class="cur"></span>';
        return setTimeout(typeLine, 28 + Math.random() * 40);
      }
      out += html(ln) + '\n'; li++; ci = 0;
      el.innerHTML = out + '<span class="cur"></span>';
      setTimeout(typeLine, isCmd ? 260 : 90);
    };
    typeLine();
  }

  /* ---------------- Render: skills ---------------- */
  function renderSkills() {
    const row = ([n, v, sub]) => `<div class="skill"><div class="top"><div>${esc(n)}${sub ? `<small>${esc(sub)}</small>` : ''}</div><span>${v}%</span></div><div class="bar"><i data-w="${v}"></i></div></div>`;
    $('#skills-dev .list').innerHTML = PF.skills.dev.map(row).join('');
    $('#skills-sec .list').innerHTML = PF.skills.sec.map(row).join('');
    if (!$('#marquee').children.length) {
      const tags = PF.tags.map(([n, s]) => `<span class="tag ${s ? 'sec' : ''}">${esc(n)}</span>`).join('');
      $('#marquee').innerHTML = tags + tags;
    }
    barsObserver && $$('.bar i').forEach((b) => barsObserver.observe(b));
  }

  /* ---------------- Render: timeline ---------------- */
  function renderTimeline() {
    $('#timeline').innerHTML = PF.timeline.map((x, i) => `<div class="tl-item ${x.sec ? 'sec' : ''} reveal">
      <span class="node">${icon(x.icon)}</span>
      <div class="card tl-card"><div class="when">${esc(x.when)}</div><h3>${esc(L(x.title))}</h3><div class="where">${esc(L(x.where))}</div><p>${esc(L(x.text))}</p>
      ${x.chips.length ? `<div class="chips">${x.chips.map((c) => `<span class="mini">${esc(c)}</span>`).join('')}</div>` : ''}</div></div>`).join('');
  }

  /* ---------------- Render: projects ---------------- */
  let filter = 'all';
  function cover(p) {
    if (p.cover === 'bot') return `<div class="bot-cover"><span class="bubble">/start</span><span class="bubble me">🎵 Music</span><div class="eq">${'<i></i>'.repeat(9)}</div></div>`;
    if (p.cover === 'image') return `<img class="p-illus" src="${p.img}" alt="" loading="lazy">`;
    if (p.cover === 'browser') return `<div class="browser"><img src="${p.shots[0]}" alt="" loading="lazy"></div>`;
    const s = p.shots;
    return `${s[1] ? `<div class="phone side"><img src="${s[1]}" alt="" loading="lazy"></div>` : ''}<div class="phone"><img src="${s[0]}" alt="" loading="lazy"></div>${s[2] ? `<div class="phone side r"><img src="${s[2]}" alt="" loading="lazy"></div>` : ''}`;
  }
  function renderProjects() {
    const grid = $('#projects-grid');
    grid.innerHTML = PF.projects.map((p, i) => `<button class="card project reveal ${filter !== 'all' && p.cat !== filter ? 'hide' : ''}" data-id="${p.id}" data-cat="${p.cat}" aria-label="${esc(t('p.open'))}: ${esc(L(p.title))}">
      <div class="p-cover ${p.g}">${cover(p)}</div>
      <div class="p-body"><div class="p-meta"><span class="p-cat">${esc(L(p.type))}</span>${p.isNew ? `<span class="new-badge">${esc(t('p.new'))}</span>` : ''}</div>
      <h3>${esc(L(p.title))}</h3><p>${esc(L(p.desc))}</p>
      <div class="p-stack">${p.stack.map((s) => `<span class="mini">${esc(s)}</span>`).join('')}</div></div></button>`).join('');
    $$('.project', grid).forEach((c, i) => { c.dataset.d = (i % 3) * 90; });
  }
  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    filter = b.dataset.f;
    $$('#filters button').forEach((x) => x.classList.toggle('on', x === b));
    let k = 0;
    $$('#projects-grid .project').forEach((c) => {
      const show = filter === 'all' || c.dataset.cat === filter;
      c.classList.toggle('hide', !show);
      c.classList.remove('enter');
      if (show) { c.classList.add('in'); void c.offsetWidth; c.style.animationDelay = (k++ * 70) + 'ms'; c.classList.add('enter'); }
    });
  });

  /* ---------------- Project modal + gallery ---------------- */
  const pm = $('#pmodal'); let cur = null, idx = 0, lastFocus = null;
  function openProject(id) {
    cur = PF.projects.find((p) => p.id === id); if (!cur) return;
    idx = 0; lastFocus = document.activeElement;
    const rows = [[t('p.type'), L(cur.type)], [t('p.client'), L(cur.client)], [t('p.role'), L(cur.role)], cur.year ? [t('p.year'), cur.year] : null].filter(Boolean);
    $('#pm-info').innerHTML = `<span class="p-cat">${esc(L(cur.type))}</span><h3 id="pm-title">${esc(L(cur.title))}</h3><p>${esc(L(cur.desc))}</p>
      <div class="pm-rows">${rows.map(([a, b]) => `<div><span>${esc(a)}</span><b>${esc(b)}</b></div>`).join('')}</div>
      <div class="p-stack">${cur.stack.map((s) => `<span class="mini">${esc(s)}</span>`).join('')}</div>
      ${cur.links ? `<div class="pm-links">${cur.links.map((l) => `<a class="btn btn-primary" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${icon(l.icon)}<span>${esc(l.label)}</span>${icon('ext')}</a>`).join('')}</div>` : ''}`;
    $('.gallery', pm).style.display = '';
    showShot();
    pm.classList.add('open'); document.body.classList.add('locked');
    setTimeout(() => $('.close', pm).focus(), 50);
  }
  function showShot() {
    const shots = cur.shots, stage = $('#pm-stage');
    if (!shots.length) {
      stage.innerHTML = `<div class="bot-cover"><span class="bubble">/start</span><span class="bubble me">🎵 Music</span><div class="eq">${'<i></i>'.repeat(11)}</div><p class="mono">${esc(t('p.noshots'))}</p></div>`;
      $('#pm-dots').innerHTML = ''; $('#pm-prev').hidden = $('#pm-next').hidden = true; return;
    }
    $('#pm-prev').hidden = $('#pm-next').hidden = shots.length < 2;
    stage.innerHTML = `<img src="${shots[idx]}" alt="${esc(L(cur.title))} — ${idx + 1}/${shots.length}" class="${cur.cover === 'browser' ? 'wide' : ''}">`;
    $('#pm-dots').innerHTML = shots.length > 1 ? shots.map((_, i) => `<button class="${i === idx ? 'on' : ''}" data-i="${i}" aria-label="${i + 1}"></button>`).join('') : '';
    if (shots[idx + 1]) { const im = new Image(); im.src = shots[idx + 1]; }
  }
  const step = (d) => { if (!cur || cur.shots.length < 2) return; idx = (idx + d + cur.shots.length) % cur.shots.length; showShot(); };
  $('#pm-prev').addEventListener('click', () => step(-1));
  $('#pm-next').addEventListener('click', () => step(1));
  $('#pm-dots').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) { idx = +b.dataset.i; showShot(); } });
  let tx = null;
  $('.gallery', pm).addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
  $('.gallery', pm).addEventListener('touchend', (e) => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); tx = null; });
  $('#projects-grid').addEventListener('click', (e) => { const c = e.target.closest('.project'); if (c) openProject(c.dataset.id); });

  /* ---------------- Certificates ---------------- */
  function renderCerts() {
    $('#certs').innerHTML = PF.certs.map((c, i) => `<div class="card cert reveal" data-d="${i * 100}">
      <button class="thumb" data-img="${c.img}" aria-label="${esc(L(c.title))}"><img src="${c.img}" alt="${esc(L(c.title))}" loading="lazy"><span class="zoom">${icon('zoom')}</span></button>
      <div class="c-body"><div class="issuer">${esc(L(c.issuer))}</div><h3>${esc(L(c.title))}</h3>
      <div class="c-meta">${c.date ? `<span>${esc(t('cert.date'))}: ${esc(c.date)}</span>` : ''}${c.id ? `<span class="mono">${esc(t('cert.id'))}: ${esc(c.id.length > 14 ? c.id.slice(0, 13) + '…' : c.id)}</span>` : ''}</div>
      ${c.verify ? `<a class="verify" href="${esc(c.verify)}" target="_blank" rel="noopener noreferrer">${icon('shield')}${esc(t('cert.verify'))}${icon('ext')}</a>` : ''}</div></div>`).join('');
  }
  const lb = $('#lightbox');
  $('#certs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-img]'); if (!b) return;
    lastFocus = b; $('#lb-img').src = b.dataset.img; $('#lb-img').alt = b.getAttribute('aria-label');
    lb.classList.add('open'); document.body.classList.add('locked'); setTimeout(() => $('.close', lb).focus(), 50);
  });

  function closeModals() {
    [pm, lb].forEach((m) => m.classList.remove('open'));
    document.body.classList.remove('locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $$('[data-close]').forEach((x) => x.addEventListener('click', closeModals));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModals();
    if (pm.classList.contains('open')) { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }
  });

  /* ---------------- Reveal & counters & bars ---------------- */
  let revealObserver = null, barsObserver = null;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) { $$('.reveal').forEach((el) => el.classList.add('in')); return; }
    $$('.reveal:not(.in)').forEach((el) => {
      if (el.dataset.d) el.style.setProperty('--d', el.dataset.d + 'ms');
      revealObserver.observe(el);
    });
  }
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in'); revealObserver.unobserve(en.target);
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    barsObserver = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.style.width = en.target.dataset.w + '%'; barsObserver.unobserve(en.target);
    }), { threshold: 0.4 });
    const countObs = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, to = +el.dataset.count, from = to > 1000 ? to - 40 : 0, t0 = performance.now(), dur = reduce ? 1 : 1400;
      const f = (now) => { const k = Math.min(1, (now - t0) / dur), v = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))); el.textContent = v; if (k < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f); countObs.unobserve(el);
    }), { threshold: 0.6 });
    $$('[data-count]').forEach((el) => countObs.observe(el));
    const termObs = new IntersectionObserver((ents) => { if (ents[0].isIntersecting) { runTerminal(); termObs.disconnect(); } }, { threshold: 0.3 });
    termObs.observe($('#term'));
  } else { runTerminal(); }

  // Stagger: guruhlardagi elementlarga kechikish
  function stagger() {
    ['.stats', '.sec-grid', '.services', '.labs', '.facts', '.hero-text'].forEach((g) => $$(g).forEach((box) => {
      Array.from(box.children).forEach((c, i) => { if (c.classList.contains('reveal')) c.dataset.d = i * 90; });
    }));
    $$('.tl-item').forEach((c, i) => { c.dataset.d = i * 60; });
  }

  /* ---------------- Card spotlight + tilt + magnetic ---------------- */
  if (fine && !reduce) {
    document.addEventListener('pointermove', (e) => {
      const c = e.target.closest && e.target.closest('.card'); if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
    $$('.magnetic').forEach((b) => {
      b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`; });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
    const av = $('#avatar');
    $('.hero').addEventListener('pointermove', (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      av.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    $('.hero').addEventListener('pointerleave', () => { av.style.transform = ''; });
  }

  /* ---------------- Hero network canvas ---------------- */
  (function net() {
    const cv = $('#net'); if (!cv || reduce) return;
    const ctx = cv.getContext('2d'); let w, h, pts = [], raf = null, visible = true;
    const mouse = { x: -999, y: -999 };
    function size() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(80, (w * h) / 16000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 }));
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
          if (d < 14000) { ctx.strokeStyle = `rgba(61,220,132,${0.16 * (1 - d / 14000)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const md = (a.x - mouse.x) ** 2 + (a.y - mouse.y) ** 2;
        if (md < 30000) { ctx.strokeStyle = `rgba(34,211,238,${0.35 * (1 - md / 30000)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.fillStyle = 'rgba(148,233,200,.55)'; ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, Math.PI * 2); ctx.fill();
      }
      raf = visible ? requestAnimationFrame(frame) : null;
    }
    size(); frame();
    addEventListener('resize', () => { clearTimeout(net.t); net.t = setTimeout(size, 200); });
    cv.parentElement.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    cv.parentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
    new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible && !raf) frame(); }).observe(cv);
    document.addEventListener('visibilitychange', () => { visible = !document.hidden; if (visible && !raf) frame(); });
  })();

  /* ---------------- Contact form → email ilovasi ---------------- */
  $('#contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target, name = f.name.value.trim(), email = f.email.value.trim(), msg = f.message.value.trim(), topic = f.topic.value;
    const checks = [[f.name, name.length >= 2], [f.email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)], [f.message, msg.length >= 10]];
    let ok = true;
    checks.forEach(([el, good]) => { el.closest('.field').classList.toggle('bad', !good); if (!good) ok = false; });
    if (!ok) { const bad = $('.field.bad input, .field.bad textarea', f); if (bad) bad.focus(); return; }
    const body = `${msg}\n\n— ${name} <${email}>`;
    location.href = `mailto:shoxruxshodmonov022@gmail.com?subject=${encodeURIComponent('[Portfolio] ' + topic + ' — ' + name)}&body=${encodeURIComponent(body)}`;
  });
  $('#contact-form').addEventListener('input', (e) => { const fl = e.target.closest('.field'); if (fl) fl.classList.remove('bad'); });

  /* ---------------- Init ---------------- */
  const yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();
  applyLang();
  stagger();
  observeReveals();
  onScroll();
})();
