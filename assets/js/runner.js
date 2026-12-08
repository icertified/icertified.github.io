/* iCertified – exam runner and result review */
(function () {
  const IC = window.IC; const { esc, icon, rich } = IC;
  let timerId = null, keyHandler = null, visHandler = null;
  const stopTimer = () => { if (timerId) { clearInterval(timerId); timerId = null; } if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; } if (visHandler) { document.removeEventListener('visibilitychange', visHandler); visHandler = null; } };
  IC.stopRunner = () => { stopTimer(); document.body.classList.remove('focus-mode'); };

  // ---- shared option renderer (runner + review) ----
  function optionsHtml(q, it, picked, o) {
    // o: {locked, reveal}  picked = array of ORIGINAL indices
    const multi = q.type === 'multi';
    return it.perm.map((orig, pos) => {
      const sel = picked.includes(orig), isAns = q.ans.includes(orig); let cls = 'opt' + (multi ? ' multi' : '');
      if (o.reveal) { cls += ' locked'; if (isAns && sel) cls += ' right'; else if (sel && !isAns) cls += ' wrong'; else if (isAns) cls += ' right missed'; }
      else if (sel) cls += ' sel';
      const sr = o.reveal ? `<span class="visually-hidden">${isAns && sel ? 'Your answer, correct. ' : sel ? 'Your answer, incorrect. ' : isAns ? 'Correct answer, not selected. ' : ''}</span>` : '';
      const mark = o.reveal ? (isAns ? `<span class="ms-auto text-success">${icon('check', 18)}</span>` : sel ? `<span class="ms-auto text-danger">${icon('x', 18)}</span>` : '') : '';
      return `<div class="${cls}" ${o.reveal || o.static ? '' : `data-opt="${orig}" role="${multi ? 'checkbox' : 'radio'}" aria-checked="${sel}" tabindex="0"`}>${sr}<span class="ltr">${IC.letter(pos)}</span><span class="tx">${rich(q.opts[orig])}</span>${mark}</div>`;
    }).join('');
  }

  // ======================= RUNNER =======================
  IC.runExam = cert => {
    stopTimer();
    const at = IC.activeAttempt(cert.id);
    if (!at) { location.hash = '#/start'; return; }
    document.body.classList.add('focus-mode');
    const view = IC.$('#view'); const exam = at.mode === 'exam'; const N = at.questions.length; at.unsure = at.unsure || {}; const ann = {};
    // Per-question time (B7): only attempts created by this version (qtv 1) record it. Counts only while the question is on screen and the page is visible, never after a practice answer is checked, and one stretch adds at most IC.insights.DWELL_CAP seconds.
    let tick = Date.now(), ticking = !document.hidden;
    const flush = () => { const now = Date.now(); if (at.qtv === 1 && ticking && at.qt) { const cur = at.questions[at.cur]; if (cur && !(!exam && at.checked[cur.id])) { const s = Math.min((now - tick) / 1000, 300); if (s > 0) at.qt[cur.id] = Math.round(((at.qt[cur.id] || 0) + s) * 10) / 10; } } tick = now; };
    const persist = () => { flush(); IC.setActive(at); };
    const remaining = () => at.limit ? Math.max(0, at.limit - (Date.now() - at.started) / 1000) : 0;

    function render() {
      const ae = document.activeElement; let fsel = null;
      if (ae && ae !== document.body && view.contains(ae)) { if (ae.dataset.opt != null) fsel = '[data-opt="' + ae.dataset.opt + '"]'; else for (const k of ['jump', 'prev', 'next', 'flag', 'unsure', 'save', 'check', 'finish', 'navtoggle', 'exit']) if (k in ae.dataset) { fsel = '[data-' + k + (ae.dataset[k] !== '' ? '="' + ae.dataset[k] + '"' : '') + ']'; break; } }
      const it = at.questions[at.cur]; const q = cert.qmap[it.id]; const picked = at.answers[it.id] || []; const checked = !!at.checked[it.id];
      const answered = Object.keys(at.answers).filter(k => at.answers[k].length).length; const pts = IC.points(cert, q);
      const reveal = !exam && checked; const ok = reveal && IC.isCorrect(q, picked);
      const grid = at.questions.map((x, i) => {
        const a = at.answers[x.id] && at.answers[x.id].length; let c = '';
        if (i === at.cur) c += ' cur'; else if (!exam && at.checked[x.id]) c += IC.isCorrect(cert.qmap[x.id], at.answers[x.id]) ? ' good' : ' bad'; else if (a) c += ' ans';
        if (at.flags[x.id]) c += ' flag'; const st = a ? 'answered' : 'not answered'; return `<button class="${c}" data-jump="${i}" aria-label="Question ${i + 1}, ${st}${at.flags[x.id] ? ', flagged' : ''}" ${i === at.cur ? 'aria-current="step"' : ''}>${i + 1}</button>`;
      }).join('');
      view.innerHTML = `<div class="ex">
        <div class="ex-top"><button class="ic-iconbtn" data-exit title="Exit to menu" aria-label="Exit">${icon('arrowL', 18)}</button>
          <div class="flex-grow-1" style="min-width:200px"><h2 class="ex-title">${esc(at.title)}</h2><div class="progress mt-1"><div class="progress-bar" style="width:${(answered / N) * 100}%"></div></div></div>
          <span class="chip ${exam ? 'warn' : ''}">${exam ? 'Exam mode' : 'Practice mode'}</span>
          ${at.limit ? `<span class="ex-timer" id="exTimer" role="timer" aria-label="Time remaining">${icon('clock', 18)}<span id="exTimerTx">${IC.fmtTime(remaining())}</span></span>` : ''}
          <button class="ic-iconbtn d-lg-none" data-navtoggle title="Question navigator">${icon('grid', 18)}</button>
          <button class="btn btn-primary" data-finish>Finish</button></div>
        <div class="ex-body"><div>
          <div class="ic-card qcard"><div class="qmeta"><span class="badge-k k-${q.k}">${q.k}</span><b>Question ${at.cur + 1} of ${N}</b><span>· ${pts} point${pts > 1 ? 's' : ''}</span>${exam ? '' : `<span>· Ch ${q.ch} · ${esc(q.lo)}</span>`}${q.type === 'multi' ? '<span class="chip">Select two</span>' : ''}${at.flags[it.id] ? `<span class="chip warn">${icon('flag', 13)} Flagged</span>` : ''}${at.unsure[it.id] ? '<span class="chip">Not sure</span>' : ''}${IC.isBookmarked(cert, it.id) ? '<span class="chip">Saved</span>' : ''}</div>
            <div class="qtext" id="qtext" tabindex="-1">${rich(q.q)}</div><div id="opts" role="${q.type === 'multi' ? 'group' : 'radiogroup'}" aria-labelledby="qtext">${optionsHtml(q, it, picked, { reveal })}</div>
            ${reveal ? `<div class="explain fade-in" tabindex="-1"><b class="h">${ok ? 'Correct' : 'Not quite'} · explanation</b>${rich(q.exp)}</div>` : ''}</div>
          <div class="ex-foot"><button class="btn btn-soft" data-prev ${at.cur === 0 ? 'disabled' : ''}>${icon('arrowL', 18)} Previous</button>
            <div class="d-flex gap-2 flex-wrap"><button class="btn ${at.flags[it.id] ? 'btn-warning' : 'btn-soft'}" data-flag aria-pressed="${!!at.flags[it.id]}">${icon('flag', 18)} ${at.flags[it.id] ? 'Unflag' : 'Flag'}</button><button class="btn ${at.unsure[it.id] ? 'btn-warning' : 'btn-soft'}" data-unsure aria-pressed="${!!at.unsure[it.id]}" title="Mark that you are guessing or unsure, to review it afterwards">Not sure</button><button class="btn btn-soft" data-save aria-pressed="${IC.isBookmarked(cert, it.id)}" title="Save this question to practise it later">${IC.isBookmarked(cert, it.id) ? 'Saved' : 'Save'}</button>
              ${!exam ? '<button class="btn btn-soft" data-report title="Tell us about a problem with this question">Report a problem</button>' : ''}${!exam && !checked ? `<button class="btn btn-primary" data-check ${picked.length ? '' : 'disabled'}>Check answer</button>` : ''}</div>
            <button class="btn btn-primary" data-next>${at.cur === N - 1 ? 'Review & finish' : 'Next'} ${icon('arrowR', 18)}</button></div>
          <div class="small text-muted mt-2">Shortcuts: ← → navigate · 1–${q.opts.length} choose · F flag · U not sure · B save${exam ? '' : ' · Enter check'}</div></div>
          <aside class="ex-nav ic-card" id="exNav"><div class="d-flex justify-content-between align-items-center mb-3"><b>Navigator</b><span class="small text-muted">${answered}/${N} answered</span></div><div class="navgrid">${grid}</div>
            <div class="legend"><span><i style="background:var(--ic-primary-600)"></i>Current</span><span><i style="background:var(--ic-primary-soft);border-color:var(--ic-primary)"></i>Answered</span><span><i style="background:var(--ic-warn)"></i>Flagged</span></div></aside></div></div>`;
      const nav = IC.$('#exNav'); const scroller = IC.$('.navgrid button.cur'); scroller && scroller.scrollIntoView({ block: 'nearest' });
      bind(); if (nav) nav.classList.remove('show');
      if (fsel) { const n = (fsel === '[data-check]' ? IC.$('.explain', view) : view.querySelector(fsel)) || IC.$('.explain', view) || IC.$('#qtext', view); if (n && !n.disabled) n.focus({ preventScroll: true }); }
    }

    function choose(orig) {
      const it = at.questions[at.cur]; const q = cert.qmap[it.id]; if (!exam && at.checked[it.id]) return;
      let cur = (at.answers[it.id] || []).slice();
      if (q.type === 'multi') { cur = cur.includes(orig) ? cur.filter(x => x !== orig) : [...cur, orig]; if (cur.length > 2) { cur.shift(); IC.toast('You can choose two answers. Your oldest choice was replaced.'); } } else cur = [orig];
      at.answers[it.id] = cur.sort(); persist(); render();
    }
    function go(i) { flush(); at.cur = Math.max(0, Math.min(N - 1, i)); persist(); render(); window.scrollTo(0, 0); }
    function finish(auto) {
      const unanswered = at.questions.filter(x => !(at.answers[x.id] && at.answers[x.id].length)).length; const flagged = Object.keys(at.flags).filter(k => at.flags[k]).length;
      const submit = () => { flush(); stopTimer(); at.finished = true; at.ended = Date.now(); at.result = IC.score(cert, at); IC.saveAttempt(at); IC.clearActive(cert.id); location.hash = '#/result/' + at.id; };
      if (auto) return submit();
      const m = IC.modal(`<div class="modal-header border-0"><h5 class="modal-title">Finish this test?</h5></div><div class="modal-body">
        <div class="kv mb-3"><div><b>${N - unanswered}</b><span>answered</span></div><div><b class="${unanswered ? 'text-danger' : ''}">${unanswered}</b><span>unanswered</span></div><div><b>${flagged}</b><span>flagged</span></div></div>
        <p class="text-muted mb-0">${unanswered ? 'Unanswered questions score zero. You can go back and complete them.' : 'All questions answered. Ready to see your score?'}</p></div>
        <div class="modal-footer border-0"><button class="btn btn-soft" data-bs-dismiss="modal">Keep working</button><button class="btn btn-primary" id="subOk">Submit &amp; see results</button></div>`);
      IC.$('#subOk', m.el).onclick = () => { m.hide(); submit(); };
    }
    function bind() {
      view.onclick = e => {
        const t = e.target.closest('button, [data-opt]'); if (!t) return;
        if (t.dataset.opt != null) return choose(+t.dataset.opt);
        if (t.dataset.jump != null) return go(+t.dataset.jump);
        if ('prev' in t.dataset) return go(at.cur - 1);
        if ('next' in t.dataset) return at.cur === N - 1 ? finish() : go(at.cur + 1);
        if ('flag' in t.dataset) { const id = at.questions[at.cur].id; at.flags[id] = !at.flags[id]; persist(); return render(); }
        if ('unsure' in t.dataset) { const id = at.questions[at.cur].id; if (at.unsure[id]) delete at.unsure[id]; else at.unsure[id] = true; persist(); return render(); }
        if ('save' in t.dataset) { IC.toggleBookmark(cert, at.questions[at.cur].id); return render(); }
        if ('check' in t.dataset) { flush(); at.checked[at.questions[at.cur].id] = true; persist(); return render(); }
        if ('report' in t.dataset) return IC.reportProblem(cert, { qid: at.questions[at.cur].id, where: 'Practice mode: ' + at.title });
        if ('finish' in t.dataset) return finish();
        if ('navtoggle' in t.dataset) return IC.$('#exNav').classList.toggle('show');
        if ('exit' in t.dataset) { const m = IC.modal(`<div class="modal-header border-0"><h5 class="modal-title">Leave this test?</h5></div><div class="modal-body text-muted">Your progress is saved. You can resume from the Home page${at.limit ? ' – but the exam timer keeps running' : ''}.</div><div class="modal-footer border-0"><button class="btn btn-soft" data-bs-dismiss="modal">Stay</button><button class="btn btn-primary" id="lvOk">Leave</button></div>`); IC.$('#lvOk', m.el).onclick = () => { flush(); persist(); m.hide(); location.hash = '#/home'; }; }
      };
      view.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset && e.target.dataset.opt != null) { e.preventDefault(); choose(+e.target.dataset.opt); } };
    }
    keyHandler = e => {
      if ((e.target.matches && e.target.matches('input, textarea')) || document.querySelector('.modal.show')) return;
      const it = at.questions[at.cur]; const q = cert.qmap[it.id];
      if (e.key === 'ArrowRight') go(at.cur + 1); else if (e.key === 'ArrowLeft') go(at.cur - 1);
      else if (e.key.toLowerCase() === 'f') { at.flags[it.id] = !at.flags[it.id]; persist(); render(); }
      else if (e.key.toLowerCase() === 'u') { if (at.unsure[it.id]) delete at.unsure[it.id]; else at.unsure[it.id] = true; persist(); render(); }
      else if (e.key.toLowerCase() === 'b') { IC.toggleBookmark(cert, it.id); render(); }
      else if (e.key === 'Enter' && !exam && !at.checked[it.id] && (at.answers[it.id] || []).length) { flush(); at.checked[it.id] = true; persist(); render(); }
      else if (/^[1-5]$/.test(e.key) && +e.key <= q.opts.length) choose(it.perm[+e.key - 1]);
    };
    document.addEventListener('keydown', keyHandler);
    visHandler = () => { if (document.hidden) { flush(); ticking = false; } else { tick = Date.now(); ticking = true; } }; document.addEventListener('visibilitychange', visHandler);
    if (at.limit) {
      if (remaining() <= 0) return finish(true);
      // Milestones that never apply (limit shorter than the milestone) are marked done; on a resume (more than 5 s already used) say once how much time is really left
      [600, 300, 60].forEach(m => { if (at.limit <= m) ann[m] = 1; });
      if ((Date.now() - at.started) / 1000 > 5) { const cue = IC.timeCue(remaining(), ann); if (cue) setTimeout(() => IC.announce(cue), 400); }
      timerId = setInterval(() => { const r = remaining(); const tx = IC.$('#exTimerTx'); if (tx) tx.textContent = IC.fmtTime(r); const tm = IC.$('#exTimer'); if (tm) tm.classList.toggle('low', r <= 300); const cue = IC.timeCue(r, ann); if (cue) IC.announce(cue); if (r <= 0) { IC.announce('Time is up. Submitting your answers.'); IC.toast('Time is up – submitting your answers.', 'warning'); finish(true); } }, 1000);
    }
    render();
  };

  // ======================= RESULT =======================
  function donut(pct, pass) {
    const r = 74, c = 2 * Math.PI * r, col = pass ? '#16a34a' : '#ef4444';
    return `<svg class="donut" viewBox="0 0 190 190"><circle cx="95" cy="95" r="${r}" fill="none" stroke="var(--ic-border)" stroke-width="16"/><circle cx="95" cy="95" r="${r}" fill="none" stroke="${col}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${(c * Math.min(pct, 100)) / 100} ${c}" transform="rotate(-90 95 95)"/><text x="95" y="96" text-anchor="middle" font-size="40" fill="currentColor">${Math.round(pct)}%</text><text x="95" y="124" text-anchor="middle" font-size="13" fill="${col}" style="font-weight:700;letter-spacing:.1em">${pass ? 'PASSED' : 'NOT PASSED'}</text></svg>`;
  }
  IC.runResult = (cert, id) => {
    IC.stopRunner();
    const at = IC.getAttempt(cert.id, id); const el = IC.$('#view');
    if (!at || !at.result) { location.hash = '#/results'; return; }
    const r = at.result; let filter = 'all';
    const secs = Math.max(0, Math.round(((at.ended || at.started) - at.started) / 1000));
    const rows = at.questions.map((it, i) => { const q = cert.qmap[it.id]; const ans = at.answers[it.id] || []; return { it, q, i, ans, ok: IC.isCorrect(q, ans), skip: !ans.length, flag: !!at.flags[it.id], unsure: !!(at.unsure || {})[it.id] }; });
    const weak = cert.chapters.map(c => ({ c, v: r.byChapter[c.n] })).filter(x => x.v && x.v.t && x.v.c / x.v.t < 0.65);
    const cat = IC.catalogue(cert); const spec = IC.findSpec(cert, at.specId);
    // Per-test retry: only the misses of THIS test that are not yet fixed in a later attempt.
    const missedAll = IC.missedIn(cert, at, true).length, retryN = IC.missedIn(cert, at).length;
    const retryBtn = retryN ? `<button class="btn btn-primary" data-start="retry-${at.id}">${icon('refresh', 18)} Retry the ${retryN} ${retryN < missedAll ? 'still missed from' : 'I missed in'} this test</button>` : (missedAll ? '<div class="callout good mb-0"><b>All fixed</b>You have since answered every question you missed in this test correctly.</div>' : '');

    function review() {
      const list = rows.filter(x => filter === 'all' || (filter === 'wrong' && !x.ok && !x.skip) || (filter === 'skip' && x.skip) || (filter === 'flag' && x.flag) || (filter === 'unsure' && x.unsure) || (filter === 'right' && x.ok));
      return list.map(x => `<div class="ic-card rv"><div class="hd"><span class="num ${x.ok ? 'good' : x.skip ? 'skip' : 'bad'}">${x.i + 1}</span><span class="badge-k k-${x.q.k}">${x.q.k}</span><span class="chip">Ch ${x.q.ch}</span><span class="text-muted small">${esc(x.q.lo)} · ${IC.points(cert, x.q)} pt</span>${x.flag ? `<span class="chip warn">${icon('flag', 12)} flagged</span>` : ''}${x.unsure ? '<span class="chip">not sure</span>' : ''}<button class="btn btn-sm btn-soft ms-auto" data-rp="${esc(x.q.id)}">Report a problem</button><button class="btn btn-sm btn-soft" data-bm="${esc(x.q.id)}" aria-pressed="${IC.isBookmarked(cert, x.q.id)}">${IC.isBookmarked(cert, x.q.id) ? 'Saved' : 'Save question'}</button><span class="chip ${x.ok ? 'ok' : 'bad'}">${x.ok ? 'Correct' : x.skip ? 'Unanswered' : 'Incorrect'}</span></div>
        <div class="qtext" style="font-size:1rem">${rich(x.q.q)}</div>${optionsHtml(x.q, x.it, x.ans, { reveal: true })}<div class="explain"><b class="h">Explanation</b>${rich(x.q.exp)}</div></div>`).join('') || '<div class="ic-card empty">Nothing in this filter.</div>';
    }
    function paint() {
      el.innerHTML = `<div class="fade-in"><a href="#/results" class="small text-decoration-none">← All results</a>
      <div class="ic-card pad my-3"><div class="d-flex flex-wrap gap-4 align-items-center">${donut(r.pct, r.pass)}
        <div class="flex-grow-1" style="min-width:260px"><div class="eyebrow">${esc(at.mode === 'exam' ? 'Exam mode' : 'Practice mode')} · ${esc(cert.short)}</div><h2 class="mb-1">${esc(at.title)}</h2><div class="text-muted mb-3">${esc(at.name)} · ${IC.fmtDate(at.ended)}</div>
          <div class="kv"><div><b>${r.earned}/${r.total}</b><span>points (pass ${r.passMark})</span></div><div><b class="text-success">${r.correct}</b><span>correct</span></div><div><b class="text-danger">${r.wrong}</b><span>wrong</span></div><div><b>${r.unanswered}</b><span>unanswered</span></div><div><b>${IC.fmtTime(secs)}</b><span>time used</span></div></div>
          <p class="mt-3 mb-0 ${r.pass ? 'text-success' : 'text-danger'} fw-semibold">${r.pass ? (at.sim && at.mode === 'exam' ? 'You reached the pass mark in this simulation. One result is not proof of readiness: repeat it under timed conditions and check the readiness panel.' : 'You reached the pass mark in this test. Practice scores are a guide, not a prediction of the real exam.') : `You need ${r.passMark - r.earned} more point${r.passMark - r.earned > 1 ? 's' : ''} to reach the pass mark. Review the explanations below.`}</p></div></div></div>
      <div class="row g-3 mb-3"><div class="col-lg-7"><div class="ic-card pad h-100"><h5 class="mb-3">Score by chapter</h5>${cert.chapters.filter(c => r.byChapter[c.n]).map(c => { const v = r.byChapter[c.n]; const p = Math.round((v.c / v.t) * 100); return `<div class="pbar"><div class="lbl">Ch ${c.n}</div><div class="track"><div class="fill" style="width:${p}%;background:${IC.colorFor(p)}"></div></div><div class="val">${p}% (${v.c}/${v.t})</div></div>`; }).join('')}
        <h6 class="mt-3">By level</h6>${['K1', 'K2', 'K3'].filter(k => r.byK[k]).map(k => { const v = r.byK[k]; const p = Math.round((v.c / v.t) * 100); return `<div class="pbar"><div class="lbl"><span class="badge-k k-${k}">${k}</span></div><div class="track"><div class="fill" style="width:${p}%;background:${IC.colorFor(p)}"></div></div><div class="val">${p}% (${v.c}/${v.t})</div></div>`; }).join('')}</div></div>
        <div class="col-lg-5"><div class="ic-card pad h-100"><h5>What next?</h5>${weak.length ? `<div class="callout warn mb-3"><b>Weak chapters (below 65%)</b>${weak.map(x => `<a href="#/study/${x.c.n}">Chapter ${x.c.n}</a>`).join(' · ')}</div>` : '<div class="callout good mb-3"><b>Solid</b>No chapter below the pass line in this attempt.</div>'}
          ${rows.filter(x => x.ok && x.unsure).length ? `<div class="callout mb-3"><b>Correct but not sure</b>${rows.filter(x => x.ok && x.unsure).length} of your correct answers were marked not sure. Use the “Not sure” filter below: a lucky guess is not knowledge.</div>` : ''}<div class="d-grid gap-2">${retryBtn}${IC.wrongQids(cert).length > retryN ?`<button class="btn btn-soft" data-start="${cat.quick.mistakes.id}">Retry all my past mistakes (${IC.wrongQids(cert).length})</button>` : ''}${spec ? `<button class="btn btn-soft" data-start="${esc(spec.id)}">Take this test again</button>` : ''}<a class="btn btn-soft" href="#/whole">More whole tests</a><a class="btn btn-soft" href="#/chapters">Chapter-wise practice</a></div></div></div></div>
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3"><h4 class="m-0">Answer review</h4><div class="filter-chips d-flex gap-2 flex-wrap">${[['all', 'All ' + rows.length], ['wrong', 'Wrong ' + r.wrong], ['skip', 'Unanswered ' + r.unanswered], ['right', 'Correct ' + r.correct], ['flag', 'Flagged ' + rows.filter(x => x.flag).length], ['unsure', 'Not sure ' + rows.filter(x => x.unsure).length]].map(f => `<button data-f="${f[0]}" class="${filter === f[0] ? 'on' : ''}" aria-pressed="${filter === f[0]}">${f[1]}</button>`).join('')}</div></div>
      <div id="rvList">${review()}</div></div>`;
      IC.$$('[data-rp]', el).forEach(b => b.onclick = () => IC.reportProblem(cert, { qid: b.dataset.rp, where: 'Result review (' + (at.mode === 'exam' ? 'exam mode' : 'practice mode') + ')' }));
      IC.$$('[data-bm]', el).forEach(b => b.onclick = () => { const on = IC.toggleBookmark(cert, b.dataset.bm); b.textContent = on ? 'Saved' : 'Save question'; b.setAttribute('aria-pressed', on); });
      IC.$$('[data-f]', el).forEach(b => b.onclick = () => { filter = b.dataset.f; paint(); IC.$('#rvList').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    }
    paint();
  };
})();
