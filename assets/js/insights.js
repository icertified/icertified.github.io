/* iCertified – learning insights, score trends, pacing, study plan and Report a problem (B7).
   Everything is computed on this device from the attempts already stored; nothing is sent anywhere.
   Insights never change scoring or the readiness calculation. */
(function () {
  const IC = window.IC; const { esc, icon } = IC;
  const MIN_N = 5;          // fewer distinct questions than this: show counts, never a percentage
  const MIN_TIMED = 10;     // fewer timed answers than this: no pacing statement
  const MIN_TREND = 3;      // fewer attempts than this: no trend statement
  const DWELL_CAP = 300;    // seconds: the most one visit to one question can add

  const num = v => (typeof v === 'number' && isFinite(v) ? v : 0);
  const attemptsOf = cert => {
    const l = IC.attempts(cert.id); if (!Array.isArray(l)) return [];
    return l.filter(a => a && typeof a === 'object' && Array.isArray(a.questions) && a.answers && typeof a.answers === 'object');
  };
  const finished = cert => attemptsOf(cert).filter(a => a.result && typeof a.result === 'object' && isFinite(a.result.pct));
  const pct = (c, t) => (t ? Math.round((c / t) * 100) : 0);
  const median = a => { const s = a.slice().sort((x, y) => x - y); const m = s.length >> 1; return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : 0; };

  // ---------- Learning Objective, K-level and chapter performance ----------
  // Demonstrated performance = the LATEST answered result for each distinct question you have tried (a retried question counts once).
  function lo(cert) {
    const st = {};                                   // qid -> true/false, latest answered result, newest attempt first
    attemptsOf(cert).forEach(a => a.questions.forEach(it => { const q = it && cert.qmap[it.id]; const ans = a.answers[it.id]; if (!q || it.id in st || !Array.isArray(ans) || !ans.length) return; st[it.id] = IC.isCorrect(q, ans); }));
    const bank = {}, tried = {}, right = {}; const kBank = {}, kTried = {}, kRight = {};
    IC.pool(cert).forEach(q => { bank[q.lo] = (bank[q.lo] || 0) + 1; kBank[q.k] = (kBank[q.k] || 0) + 1; });
    Object.keys(st).forEach(id => { const q = cert.qmap[id]; if (!q || q.pool === false) return; tried[q.lo] = (tried[q.lo] || 0) + 1; kTried[q.k] = (kTried[q.k] || 0) + 1; if (st[id]) { right[q.lo] = (right[q.lo] || 0) + 1; kRight[q.k] = (kRight[q.k] || 0) + 1; } });
    const chapters = cert.chapters.map(c => {
      const rows = c.los.map(l => ({ id: l.id, k: l.k, t: l.t, bank: bank[l.id] || 0, tried: tried[l.id] || 0, right: right[l.id] || 0 }));
      rows.forEach(r => { r.enough = r.tried >= MIN_N; r.pct = r.enough ? pct(r.right, r.tried) : null; });
      const T = rows.reduce((s, r) => s + r.tried, 0), R = rows.reduce((s, r) => s + r.right, 0), B = rows.reduce((s, r) => s + r.bank, 0);
      return { n: c.n, title: c.title, rows, tried: T, right: R, bank: B, enough: T >= MIN_N, pct: T >= MIN_N ? pct(R, T) : null };
    });
    const byK = ['K1', 'K2', 'K3'].filter(k => kBank[k]).map(k => ({ k, bank: kBank[k], tried: kTried[k] || 0, right: kRight[k] || 0, enough: (kTried[k] || 0) >= MIN_N, pct: (kTried[k] || 0) >= MIN_N ? pct(kRight[k] || 0, kTried[k] || 0) : null }));
    const weak = []; chapters.forEach(c => c.rows.forEach(r => { if (r.enough && r.pct < 65) weak.push(Object.assign({ ch: c.n }, r)); })); weak.sort((a, b) => a.pct - b.pct || b.tried - a.tried);
    return { chapters, byK, weak, totalTried: Object.keys(st).length };
  }

  // ---------- Score trends (exam simulations and practice kept apart) ----------
  function series(list) {
    const pts = list.slice().sort((a, b) => num(a.ended || a.started) - num(b.ended || b.started)).slice(-12).map(a => a.result.pct);
    const n = list.length; let dir = null, msg;
    if (n < MIN_TREND) msg = `${n} attempt${n === 1 ? '' : 's'} so far. A trend needs at least ${MIN_TREND}.`;
    else {
      const all = list.slice().sort((a, b) => num(a.ended || a.started) - num(b.ended || b.started)).map(a => a.result.pct); const h = Math.floor(all.length / 2);
      const early = all.slice(0, h), late = all.slice(h); const avg = x => x.reduce((s, v) => s + v, 0) / x.length; const d = Math.round(avg(late) - avg(early));
      dir = d >= 5 ? 'up' : d <= -5 ? 'down' : 'flat';
      msg = dir === 'up' ? `Your recent attempts average ${d} points higher than your earlier ones.` : dir === 'down' ? `Your recent attempts average ${-d} points lower than your earlier ones.` : 'Your recent attempts are about the same as your earlier ones (within 5 points).';
    }
    return { n, pts, dir, msg, last: pts.length ? pts[pts.length - 1] : null };
  }
  function trends(cert) {
    const f = finished(cert);
    return { exam: series(f.filter(a => a.sim && a.mode === 'exam')), practice: series(f.filter(a => !(a.sim && a.mode === 'exam'))) };
  }

  // ---------- Time per question (only attempts that recorded it; older attempts have no per-question timing) ----------
  function timing(cert) {
    const rows = []; let tracked = 0, untracked = 0;
    finished(cert).forEach(a => {
      if (a.qtv === 1 && a.qt && typeof a.qt === 'object') { tracked++; a.questions.forEach(it => { const q = it && cert.qmap[it.id]; const s = a.qt[it.id]; const ans = a.answers[it.id]; if (q && typeof s === 'number' && s > 0 && Array.isArray(ans) && ans.length) rows.push({ s: Math.min(s, DWELL_CAP * 3), k: q.k, multi: q.type === 'multi', mode: a.mode === 'exam' ? 'exam' : 'practice' }); }); } else untracked++;
    });
    const stat = list => ({ n: list.length, mean: list.length ? Math.round(list.reduce((s, r) => s + r.s, 0) / list.length) : 0, med: Math.round(median(list.map(r => r.s))), enough: list.length >= MIN_TIMED });
    const ex = cert.exam, pace = ex && ex.questions ? Math.round((ex.minutes * 60) / ex.questions) : null;
    const by = f => ({ all: stat(rows.filter(f)), K1: stat(rows.filter(r => f(r) && r.k === 'K1')), K2: stat(rows.filter(r => f(r) && r.k === 'K2')), K3: stat(rows.filter(r => f(r) && r.k === 'K3')), pick2: stat(rows.filter(r => f(r) && r.multi)) });
    return { tracked, untracked, pace, exam: by(r => r.mode === 'exam'), practice: by(r => r.mode === 'practice') };
  }

  // ---------- Exam-date study plan (a guide that you can adjust) ----------
  const planPrefs = cert => { const p = IC.store.get('plan.' + cert.id, {}); const d = p && typeof p === 'object' ? Math.round(+p.dpw) : 5; return { dpw: d >= 1 && d <= 7 ? d : 5 }; };
  function plan(cert) {
    const days = IC.daysToExam(cert); const prefs = planPrefs(cert); const L = lo(cert);
    if (days == null) return { state: 'nodate', prefs };
    if (days < 0) return { state: 'passed', days, prefs };
    const sp = IC.studyProgress(cert); const remaining = Math.max(0, sp.total - sp.done);
    const revDays = days >= 7 ? Math.max(3, Math.round(days * 0.2)) : Math.min(days, 2); const studyDays = Math.max(0, days - revDays);
    const avail = studyDays > 0 ? Math.max(1, Math.round((studyDays * prefs.dpw) / 7)) : 0;
    const perDay = remaining && avail ? Math.ceil(remaining / avail) : 0;
    const untouched = cert.chapters.map(c => ({ n: c.n, title: c.title, tried: (L.chapters.find(x => x.n === c.n) || {}).tried || 0, study: sp.byCh[c.n] || { d: 0, t: 0 } })).filter(c => c.tried === 0 && c.study.d === 0);
    return { state: 'ok', days, prefs, remaining, total: sp.total, revDays, studyDays, avail, perDay, tight: remaining > 0 && (!avail || perDay > 6), weak: L.weak.slice(0, 3), untouched: untouched.slice(0, 3), hasStudy: sp.total > 0 };
  }

  IC.insights = { lo, trends, timing, plan, MIN_N, MIN_TIMED, MIN_TREND, DWELL_CAP };

  // ======================= HTML =======================
  const spark = (pts, label) => {
    if (!pts.length) return '';
    const w = 160, h = 40, p = 4, n = pts.length; const x = i => (n === 1 ? w / 2 : p + (i * (w - 2 * p)) / (n - 1)), y = v => h - p - (Math.min(100, Math.max(0, v)) / 100) * (h - 2 * p);
    return `<svg class="ins-spark" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}"><polyline fill="none" stroke="var(--ic-primary-600)" stroke-width="2" points="${pts.map((v, i) => x(i) + ',' + y(v)).join(' ')}"/>${pts.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="2.5" fill="var(--ic-primary-600)"/>`).join('')}</svg>`;
  };
  const cell = (r, unit) => r.enough ? `<b>${r.pct}%</b> <span class="text-muted small">(${r.right}/${r.tried})</span>` : `<span class="text-muted small">${r.tried} of ${MIN_N} needed</span>`;

  IC.planHtml = cert => {
    const p = plan(cert);
    if (p.state === 'nodate') return `<div class="ic-card pad mb-4"><h5 class="mb-1">Study plan</h5><p class="text-muted mb-2">Set your exam date and iCertified will suggest a daily study target and what to revise.</p><a href="#" class="btn btn-soft btn-sm" data-act="date">Set your exam date</a></div>`;
    if (p.state === 'passed') return `<div class="ic-card pad mb-4"><h5 class="mb-1">Study plan</h5><p class="text-muted mb-2">Your exam date has passed. Set a new date to get a fresh plan.</p><a href="#" class="btn btn-soft btn-sm" data-act="date">Change exam date</a></div>`;
    const sel = `<label class="small text-muted" for="planDpw">Days per week you can study</label> <select id="planDpw" class="form-select form-select-sm d-inline-block w-auto ms-1" data-plan-dpw>${[1, 2, 3, 4, 5, 6, 7].map(d => `<option value="${d}" ${d === p.prefs.dpw ? 'selected' : ''}>${d}</option>`).join('')}</select>`;
    const lines = [];
    if (p.hasStudy) lines.push(p.remaining === 0 ? 'You have worked through all study sections. Use the time for practice and revision.' : p.studyDays === 0 ? `${p.remaining} study section${p.remaining === 1 ? '' : 's'} remain and there is little time left: focus on your weakest areas first.` : `${p.remaining} of ${p.total} study sections remain. About <b>${p.perDay} section${p.perDay === 1 ? '' : 's'} per study day</b> over the next ${p.studyDays} day${p.studyDays === 1 ? '' : 's'} (${p.prefs.dpw} study days a week).${p.tight ? ' That is a heavy pace, so consider moving the date or prioritising the areas below.' : ''}`);
    if (p.revDays) lines.push(`Keep the last ${p.revDays} day${p.revDays === 1 ? '' : 's'} for revision: flashcards, your mistakes and timed practice.`);
    const pri = p.weak.length ? `<div class="mt-2"><b class="small">Revise first (lowest accuracy, ${MIN_N}+ questions tried)</b><ul class="mb-0 small">${p.weak.map(r => `<li>${esc(r.id)} <span class="text-muted">${esc(r.t)}</span> – ${r.pct}% (${r.right}/${r.tried}) · <a href="#/chapters/${r.ch}">practise chapter ${r.ch}</a></li>`).join('')}</ul></div>` : (p.untouched.length ? `<div class="mt-2"><b class="small">Not started yet</b><ul class="mb-0 small">${p.untouched.map(c => `<li>Chapter ${c.n}: ${esc(c.title)} · <a href="#/study/${c.n}">study</a></li>`).join('')}</ul></div>` : '<div class="mt-2 small text-muted">Not enough practice yet to name weak areas. Answer at least 5 questions in a learning objective to see it here.</div>');
    return `<div class="ic-card pad mb-4" id="planCard"><div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2"><h5 class="m-0">Study plan</h5><span class="chip">${p.days} day${p.days === 1 ? '' : 's'} to your exam</span></div>${lines.map(l => `<p class="mb-2">${l}</p>`).join('')}${pri}<div class="mt-3">${sel}</div><p class="small text-muted mt-2 mb-0">A guide based on your own progress, not a prediction. Completing it does not guarantee a pass. <a href="#" data-act="date">Change exam date</a></p></div>`;
  };

  IC.insightsHtml = cert => {
    const L = lo(cert), T = trends(cert), M = timing(cert);
    const k = L.byK.map(r => `<div class="pbar ins-k"><div class="lbl"><span class="badge-k k-${r.k}">${r.k}</span></div><div class="track">${r.enough ? `<div class="fill" style="width:${r.pct}%;background:${IC.colorFor(r.pct)}"></div>` : ''}</div><div class="val">${r.enough ? `${r.pct}% (${r.right}/${r.tried})` : `${r.tried} of ${MIN_N} needed`}</div></div>`).join('');
    const chap = L.chapters.map(c => `<details class="ins-ch"><summary><span><b>Chapter ${c.n}</b> · ${esc(c.title)}</span><span class="ms-auto">${c.enough ? `<b>${c.pct}%</b> <span class="text-muted small">(${c.right}/${c.tried})</span>` : `<span class="text-muted small">${c.tried} of ${MIN_N} needed</span>`}</span></summary>
      <div class="table-responsive"><table class="table table-sm align-middle mb-2"><caption class="visually-hidden">Learning objectives of chapter ${c.n}</caption><thead><tr><th scope="col">Learning objective</th><th scope="col">Level</th><th scope="col">Accuracy</th><th scope="col">Questions tried</th></tr></thead><tbody>${c.rows.map(r => `<tr><th scope="row" class="fw-normal"><span class="lo-id">${esc(r.id)}</span> ${esc(r.t)}</th><td><span class="badge-k k-${r.k}">${r.k}</span></td><td>${cell(r)}</td><td class="small">${r.tried} of ${r.bank}</td></tr>`).join('')}</tbody></table></div></details>`).join('');
    const tr = (name, s, why) => `<div class="col-md-6"><div class="ins-trend"><div class="d-flex justify-content-between align-items-center"><b>${name}</b><span class="small text-muted">${s.n} attempt${s.n === 1 ? '' : 's'}</span></div>${spark(s.pts, `${name} scores, oldest to newest: ${s.pts.join(', ')} percent`)}<div class="small">${s.last == null ? 'No attempts yet.' : `Latest ${s.last}%. ${esc(s.msg)}`}</div><div class="small text-muted">${why}</div></div></div>`;
    const tm = (name, g) => g.all.n ? `<tr><th scope="row" class="fw-normal">${name}</th><td>${g.all.enough ? `${g.all.mean}s` : '—'}</td>${['K1', 'K2', 'K3', 'pick2'].map(x => `<td>${g[x].enough ? g[x].mean + 's' : '—'}</td>`).join('')}<td class="small text-muted">${g.all.n}</td></tr>` : '';
    const anyTime = M.exam.all.n || M.practice.all.n;
    const slow = (() => { if (!M.pace) return ''; const best = ['K3', 'K2', 'K1', 'pick2'].map(x => ({ x, g: M.exam[x] })).filter(o => o.g.enough && o.g.mean > M.pace * 1.3).sort((a, b) => b.g.mean - a.g.mean)[0]; return best ? `<div class="callout warn mt-2"><b>Pacing</b>In exam mode your ${best.x === 'pick2' ? 'pick-two' : best.x} answers average about ${best.g.mean}s each. The exam allows about ${M.pace}s per question on average, so timed practice on these may help.</div>` : ''; })();
    return `<h4 class="mb-1 mt-4">Learning insights</h4><p class="text-muted small">Built only from your own answers on this device. Accuracy uses your latest answer to each question you have tried, so a retried question counts once. It shows what you have demonstrated so far, not an estimate of mastery or of your exam result. Percentages appear once at least ${MIN_N} questions are tried.</p>
      <div class="row g-3 mb-3"><div class="col-lg-5"><div class="ic-card pad h-100"><h5 class="mb-3">Accuracy by level</h5>${k || '<p class="text-muted mb-0">No questions tried yet.</p>'}
        ${L.weak.length ? `<div class="callout warn mt-3"><b>Areas to revise</b>${L.weak.slice(0, 5).map(r => `<div class="small">${esc(r.id)} ${esc(r.t)} – ${r.pct}% (${r.right}/${r.tried})</div>`).join('')}</div>` : `<div class="callout mt-3"><b>Areas to revise</b>${L.totalTried ? 'No learning objective with at least 5 questions tried is below 65%.' : 'Answer some questions to see where to focus.'}</div>`}</div></div>
        <div class="col-lg-7"><div class="ic-card pad h-100"><h5 class="mb-2">Chapters and learning objectives</h5><div class="ins-chs">${chap}</div></div></div></div>
      <h5 class="mb-2">Score trends</h5><div class="row g-3 mb-3">${tr('Exam simulations (timed)', T.exam, 'Timed simulations count towards readiness.')}${tr('Practice and chapter tests', T.practice, 'Untimed practice is easier to repeat and is not exam evidence.')}</div>
      <h5 class="mb-2">Time per question</h5><div class="ic-card pad mb-4">${anyTime ? `<div class="table-responsive"><table class="table table-sm align-middle mb-2"><caption class="visually-hidden">Average seconds per answered question</caption><thead><tr><th scope="col">Mode</th><th scope="col">All</th><th scope="col">K1</th><th scope="col">K2</th><th scope="col">K3</th><th scope="col">Pick two</th><th scope="col">Answers timed</th></tr></thead><tbody>${tm('Exam mode', M.exam)}${tm('Practice', M.practice)}</tbody></table></div>${slow}` : '<p class="mb-1">No per-question timing yet.</p>'}
        <p class="small text-muted mb-0">${M.untracked ? `${M.untracked} earlier test${M.untracked === 1 ? '' : 's'} did not record per-question time, so no timing is shown for ${M.untracked === 1 ? 'it' : 'them'}. ` : ''}Timing is recorded from now on, only while a question is on screen and the page is visible, and not after you check an answer in practice mode. Averages need at least ${MIN_TIMED} timed answers; breaks are capped, so treat them as a rough guide. ${M.pace ? `Official pace: about ${M.pace}s per question on average.` : ''}</p></div>`;
  };

  IC.bindInsights = (root, cert) => {
    IC.$$('[data-plan-dpw]', root).forEach(s => { s.onchange = () => { IC.store.set('plan.' + cert.id, { dpw: Math.max(1, Math.min(7, +s.value || 5)) }); IC.keepScroll(); IC.route(); setTimeout(() => { const n = document.getElementById('planDpw'); if (n) n.focus({ preventScroll: true }); }, 150); }; });
  };

  // ======================= Report a problem =======================
  const CATS = ['Wrong answer or explanation', 'Unclear or ambiguous wording', 'Typo or display problem', 'Does not match the syllabus', 'Other'];
  IC.reportText = (cert, ctx, cat, comment) => {
    const q = ctx.qid ? cert.qmap[ctx.qid] : null;
    const lines = [`Certification: ${cert.short}`, q ? `Chapter: ${q.ch}` : (ctx.ch ? `Chapter: ${ctx.ch}` : null), q ? `Learning objective: ${q.lo}` : null, q ? `Question ID: ${q.id}` : null, `Where: ${ctx.where || 'unknown'}`, `Site version: ${window.ICVER || 'unknown'}`, `Category: ${cat}`, '', 'Comment:', (comment || '').trim() || '(none)'];
    return lines.filter(x => x !== null).join('\n');
  };
  IC.reportUrl = (cert, ctx, cat, comment) => {
    const q = ctx.qid ? cert.qmap[ctx.qid] : null;
    const title = `[${cert.short}] ${q ? q.id + ': ' : ''}${cat}`;
    return 'https://github.com/icertified/icertified.github.io/issues/new?title=' + encodeURIComponent(title.slice(0, 120)) + '&body=' + encodeURIComponent(IC.reportText(cert, ctx, cat, comment).slice(0, 3500));
  };
  IC.reportProblem = (cert, ctx) => {
    const m = IC.modal(`<div class="modal-header border-0"><h5 class="modal-title">Report a problem</h5><button class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div>
      <div class="modal-body"><p class="small text-muted">This opens a pre-filled public issue on GitHub in a new tab (a free GitHub account is needed to submit it). iCertified itself sends nothing. Your name, answers and progress are never included. Please do not add personal information.</p>
      <fieldset class="mb-3"><legend class="form-label fw-semibold fs-6">What is wrong?</legend>${CATS.map((c, i) => `<div class="form-check"><input class="form-check-input" type="radio" name="rpCat" id="rpc${i}" value="${esc(c)}" ${i === 0 ? 'checked' : ''}><label class="form-check-label" for="rpc${i}">${esc(c)}</label></div>`).join('')}</fieldset>
      <label class="form-label fw-semibold" for="rpTx">Comment (optional)</label><textarea id="rpTx" class="form-control" rows="3" maxlength="600"></textarea>
      <details class="mt-3"><summary class="small">What will be included</summary><pre class="small mb-0 mt-2" id="rpPrev" style="white-space:pre-wrap"></pre></details></div>
      <div class="modal-footer border-0"><button class="btn btn-soft" id="rpCopy">Copy text</button><a class="btn btn-primary" id="rpGo" target="_blank" rel="noopener noreferrer" href="#">Open on GitHub</a></div>`);
    const cat = () => (m.el.querySelector('input[name=rpCat]:checked') || {}).value || CATS[0]; const tx = IC.$('#rpTx', m.el);
    const upd = () => { IC.$('#rpPrev', m.el).textContent = IC.reportText(cert, ctx, cat(), tx.value); IC.$('#rpGo', m.el).href = IC.reportUrl(cert, ctx, cat(), tx.value); };
    m.el.addEventListener('input', upd); m.el.addEventListener('change', upd); upd();
    IC.$('#rpCopy', m.el).onclick = () => { const t = IC.reportText(cert, ctx, cat(), tx.value); const done = () => IC.toast('Report text copied.'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, () => IC.toast('Copy is not available here. Select the text under "What will be included".', 'warning')); else IC.toast('Copy is not available here. Select the text under "What will be included".', 'warning'); };
    return m;
  };
})();
