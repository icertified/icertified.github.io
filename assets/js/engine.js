/* iCertified – certification loader, exam builder, scoring (no UI code here) */
(function () {
  const IC = window.IC;

  // ---------- certification packs ----------
  IC.registry = () => window.ICREGISTRY || [];
  IC.regEntry = id => IC.registry().find(c => c.id === id);
  const loading = {};
  function loadScript(src) {
    return new Promise((res, rej) => {
      const s = document.createElement('script'); s.src = src + (window.ICVER ? '?v=' + window.ICVER : ''); s.async = false;
      s.onload = res; s.onerror = () => rej(new Error('Could not load ' + src)); document.head.appendChild(s);
    });
  }
  IC.loadCert = id => {
    const reg = IC.regEntry(id); if (!reg) return Promise.reject(new Error('Unknown certification ' + id));
    if (window.ICERT && window.ICERT[id] && window.ICERT[id].__ready) return Promise.resolve(window.ICERT[id]);
    if (loading[id]) return loading[id];
    // All of a certification's files are requested at once. Script elements added with async=false download in parallel but still run in
    // list order, so cert.js, banks and study files initialise exactly as before (the old one-file-at-a-time chain took about 9 s on a cold, slower network).
    loading[id] = Promise.all(reg.files.map(f => loadScript(`certs/${reg.folder}/${f}`))).then(() => {
      const cert = window.ICERT[id]; cert.reg = reg;
      cert.questions = (window.ICQ && window.ICQ[id]) || [];
      cert.qmap = {}; cert.questions.forEach(q => { cert.qmap[q.id] = q; });
      cert.study = (window.ICSTUDY && window.ICSTUDY[id]) || null;
      // Exam-Simulation index (built by tools/build-sim.js): eligible item ids + pre-built, audited mock exams. Absent = bank not calibrated yet.
      cert.sim = (window.ICSIM && window.ICSIM[id]) || null; cert.simSet = cert.sim ? new Set(cert.sim.eligible) : null;
      cert.__ready = true; return cert;
    });
    return loading[id];
  };

  IC.points = (cert, q) => (cert.exam.pointsByK[q.k] != null ? cert.exam.pointsByK[q.k] : 1);
  IC.pool = (cert, f) => cert.questions.filter(q => q.pool !== false && (!f || f(q)));
  IC.passMark = (cert, total) => Math.ceil((total * cert.exam.passPercent) / 100 - 1e-9);
  // Time for a generated set (saved questions, mistakes, quick quizzes): the certification's own pace (official minutes / official questions)
  // times the number of questions actually in the set, so 1 saved question suggests 2 min, not a fixed 30. Official papers keep spec.minutes.
  const genMinutes = (cert, n) => Math.max(1, Math.ceil(n * cert.exam.minutes / cert.exam.questions - 1e-9));
  const isGen = spec => !spec.qids && !!spec.gen && spec.gen !== 'blueprint';
  const estMinutes = (cert, qs) => Math.max(5, Math.ceil(qs.reduce((s, q) => s + (q.k === 'K3' ? 3 : q.k === 'K2' ? 1.5 : 1), 0)));

  // ---------- exam catalogue ----------
  function blueprintDraw(cert, rnd, used) {
    const out = [];
    Object.keys(cert.exam.blueprint).map(Number).sort().forEach(ch => {
      const bp = cert.exam.blueprint[ch];
      Object.keys(bp).forEach(k => {
        const picked = [];
        const slots = cert.exam.slots && cert.exam.slots[ch] && cert.exam.slots[ch][k]; // official LO slots (for example one K3 item per K3 LO)
        const ok = q => q.ch === ch && q.k === k && (!cert.simSet || cert.simSet.has(q.id));
        if (slots) slots.forEach(slot => { const pool = IC.shuffle(IC.pool(cert, q => ok(q) && slot.includes(q.lo) && !picked.includes(q)), rnd); const fresh = pool.filter(q => !picked.some(p => p.lo === q.lo)); const c2 = (fresh.length ? fresh : pool); if (used) c2.sort((a, b) => (used[a.id] || 0) - (used[b.id] || 0)); if (c2.length) picked.push(c2[0]); });
        let cand = IC.pool(cert, q => ok(q) && !picked.includes(q));
        cand = IC.shuffle(cand, rnd);
        if (used) cand.sort((a, b) => (used[a.id] || 0) - (used[b.id] || 0)); // stable: prefer unused
        const take = picked.concat(cand.slice(0, bp[k] - picked.length)); take.forEach(q => { if (used) used[q.id] = (used[q.id] || 0) + 1; }); out.push(...take);
      });
    });
    return out.sort((a, b) => a.ch - b.ch || a.lo.localeCompare(b.lo, undefined, { numeric: true }));
  }

  IC.catalogue = cert => {
    if (cert.__cat) return cert.__cat;
    const cat = { official: [], mocks: [], chapters: {}, random: null };
    const sets = {}; cert.questions.forEach(q => { if (q.set) (sets[q.set] = sets[q.set] || []).push(q); });
    const offTitle = { 'official-a': 'ISTQB Website Sample Exam A' };
    Object.keys(sets).forEach(sid => {
      const qs = sets[sid].slice().sort((a, b) => a.id.localeCompare(b.id));
      cat.official.push({ id: sid, kind: 'official', title: offTitle[sid] || sid, subtitle: 'Official ISTQB sample paper – questions exactly as published', qids: qs.map(q => q.id), minutes: cert.exam.minutes, shuffleOpts: false, mode: 'exam', ordered: true });
    });
    const used = {}; const nMock = cert.exam.mockCount || 5;
    if (cert.sim) cert.sim.mocks.forEach(m => cat.mocks.push({ id: 'sim-' + m.n, kind: 'sim', sim: true, title: `Exam Simulation ${m.n}`, subtitle: 'Calibrated to the official ISTQB sample paper: exact exam structure, scenario/application items, plausible distractors, no repeated questions between simulations', qids: m.qids, minutes: cert.exam.minutes, shuffleOpts: true, mode: 'exam', ordered: true }));
    else for (let m = 1; m <= nMock; m++) {
      const qs = blueprintDraw(cert, IC.rng(IC.hashStr(cert.id + 'mock' + m)), used);
      cat.mocks.push({ id: 'mock-' + m, kind: 'mock', title: `iCertified Mock Exam ${m}`, subtitle: 'Full-length mock built to the official exam blueprint', qids: qs.map(q => q.id), minutes: cert.exam.minutes, shuffleOpts: true, mode: 'exam', ordered: true });
    }
    cat.random = { id: 'random-whole', kind: cert.sim ? 'sim' : 'random', sim: !!cert.sim, title: cert.sim ? 'Exam Simulation – Random Draw' : 'iCertified Whole Test – Random Draw', subtitle: cert.sim ? 'A fresh simulation drawn to the official blueprint from calibrated questions – questions you have not seen yet come first' : 'A fresh exam drawn to the official blueprint – questions you have not seen yet come first', gen: 'blueprint', minutes: cert.exam.minutes, shuffleOpts: true, mode: 'exam', ordered: true };
    cert.chapters.forEach(chp => {
      const pool = IC.pool(cert, q => q.ch === chp.n);
      // One practice test per syllabus topic (e.g. 4.2 Black-box test techniques); big topics are split into parts of at most 20 questions.
      const topicOf = lo => (lo.match(/(\d)\.(\d)\.\d$/) || []).slice(1, 3).join('.');
      const byTopic = {}; pool.forEach(q => { const t = topicOf(q.lo); (byTopic[t] = byTopic[t] || []).push(q); });
      const titles = cert.topicTitles || {}; const list = [];
      Object.keys(byTopic).sort((x, y) => x.localeCompare(y, undefined, { numeric: true })).forEach(t => {
        const qs = byTopic[t].slice().sort((x, y) => x.lo.localeCompare(y.lo, undefined, { numeric: true }) || x.id.localeCompare(y.id));
        const parts = Math.max(1, Math.ceil(qs.length / 20)); const size = Math.ceil(qs.length / parts);
        for (let i = 0; i < parts; i++) {
          const sub = qs.slice(i * size, (i + 1) * size); if (!sub.length) continue;
          list.push({ id: `ch${chp.n}-t${t}${parts > 1 ? 'p' + (i + 1) : ''}`, kind: 'chapter', ch: chp.n, topic: t, title: `Topic ${t} · ${titles[t] || 'Practice'}${parts > 1 ? ` (part ${i + 1} of ${parts})` : ''}`, subtitle: chp.title, qids: sub.map(q => q.id), minutes: estMinutes(cert, sub), shuffleOpts: true, shuffleQ: true, mode: 'practice' });
        }
      });
      cat.chapters[chp.n] = {
        count: pool.length, sets: list,
        full: pool.length ? (() => { const nF = Math.min(pool.length, Math.max(15, Math.round(chp.points * 2.5))); return { id: `ch${chp.n}-full`, kind: 'chapter', ch: chp.n, title: `Chapter ${chp.n} · Full Chapter Test`, subtitle: `${chp.title} – exam-style, ${nF} questions from the whole chapter (least-seen first)`, gen: 'chapterFull', n: nF, minutes: Math.ceil(nF * 1.5), shuffleOpts: true, shuffleQ: true, mode: 'exam' }; })() : null,
        quick: pool.length ? { id: `ch${chp.n}-quick`, kind: 'chapter', ch: chp.n, title: `Chapter ${chp.n} · Quick 10 (random)`, subtitle: chp.title, gen: 'chapterRandom', n: 10, minutes: 15, shuffleOpts: true, shuffleQ: true, mode: 'practice' } : null
      };
    });
    cat.quick = {
      mixed: { id: 'quick-mixed', kind: 'quick', title: 'Quick Quiz · 10 mixed questions', subtitle: 'Ten questions from every chapter – unseen ones come first', gen: 'mixed', n: 10, minutes: 15, shuffleOpts: true, mode: 'practice' },
      weak: { id: 'quick-weak', kind: 'quick', title: 'Weak-Areas Drill', subtitle: 'Questions from the chapters where you score lowest', gen: 'weak', n: 15, minutes: 22, shuffleOpts: true, mode: 'practice' },
      saved: { id: 'quick-saved', kind: 'quick', title: 'Practise My Saved Questions', subtitle: 'Questions you bookmarked while studying or reviewing', gen: 'saved', n: 20, minutes: 30, shuffleOpts: true, mode: 'practice' },
      mistakes: { id: 'quick-mistakes', kind: 'quick', title: 'Retry All My Past Mistakes', subtitle: 'Questions whose latest answer was wrong, from all your earlier tests', gen: 'mistakes', n: 20, minutes: 30, shuffleOpts: true, mode: 'practice' }
    };
    cert.__cat = cat; return cat;
  };
  // Questions missed (wrong or unanswered) in one specific attempt.
  // Latest ANSWERED result per question over all attempts (attempts are stored newest-first): qid -> true (right) / false (wrong).
  IC.latestState = cert => {
    const st = {};
    IC.attempts(cert.id).forEach(a => (a.questions || []).forEach(it => { const q = cert.qmap[it.id]; const ans = (a.answers || {})[it.id]; if (!q || it.id in st || !ans || !ans.length) return; st[it.id] = IC.isCorrect(q, ans); }));
    return st;
  };
  // Questions missed (wrong/unanswered) in `at` that are NOT yet fixed – i.e. not answered correctly in a later attempt.
  // `all` = true returns every miss of the attempt regardless. `st` can be passed in to avoid recomputing per row.
  IC.missedIn = (cert, at, all, st) => {
    st = st || IC.latestState(cert);
    return (at.questions || []).filter(it => { const q = cert.qmap[it.id]; if (!q || IC.isCorrect(q, (at.answers || {})[it.id])) return false; return all || st[it.id] !== true; }).map(it => it.id);
  };
  // "Retry the questions I missed in this test" – a spec built on the fly from one attempt (id: retry-<attemptId>).
  IC.retrySpec = (cert, at) => {
    const qids = IC.missedIn(cert, at).filter(id => cert.qmap[id] && cert.qmap[id].pool !== false); if (!qids.length) return null; // retired (pool:false) questions are never re-served
    return { id: 'retry-' + at.id, kind: 'quick', title: 'Retry missed · ' + at.title, subtitle: `The ${qids.length} question${qids.length > 1 ? 's' : ''} you missed in “${at.title}”`, qids, n: qids.length, minutes: genMinutes(cert, qids.length), shuffleOpts: true, shuffleQ: true, mode: 'practice' };
  };
  IC.findSpec = (cert, id) => {
    if (/^retry-/.test(id)) { const at = IC.getAttempt(cert.id, id.slice(6)); return at ? IC.retrySpec(cert, at) : null; }
    const c = IC.catalogue(cert);
    const all = [...c.official, ...c.mocks, c.random, c.quick.mixed, c.quick.weak, c.quick.mistakes, c.quick.saved];
    Object.values(c.chapters).forEach(x => { all.push(...x.sets); if (x.full) all.push(x.full); if (x.quick) all.push(x.quick); });
    return all.find(s => s && s.id === id);
  };
  IC.specInfo = (cert, spec) => {
    let qs;
    if (spec.qids) qs = spec.qids.map(id => cert.qmap[id]);
    else if (spec.gen === 'blueprint') return { n: cert.exam.questions, total: cert.exam.totalPoints, pass: IC.passMark(cert, cert.exam.totalPoints), minutes: spec.minutes };
    else {
      const avail = (spec.gen === 'chapterRandom' || spec.gen === 'chapterFull') ? IC.pool(cert, q => q.ch === spec.ch).length : spec.gen === 'mistakes' ? (IC.wrongQids ? IC.wrongQids(cert).length : spec.n) : spec.gen === 'saved' ? IC.bookmarks(cert).length : IC.pool(cert).length;
      const n = Math.min(spec.n, avail); const pl = IC.pool(cert); const avgPts = pl.length ? pl.reduce((s, q) => s + IC.points(cert, q), 0) / pl.length : 1; return { n, total: Math.round(n * avgPts), pass: null, minutes: genMinutes(cert, n) };
    }
    const total = qs.reduce((s, q) => s + IC.points(cert, q), 0);
    return { n: qs.length, total, pass: IC.passMark(cert, total), minutes: spec.minutes };
  };

  // ---------- "seen" tracking: random draws prefer questions the learner has not met yet ----------
  IC.seen = certId => IC.store.get('seen.' + certId, {});
  IC.markSeen = (certId, ids) => { const s = IC.seen(certId); ids.forEach(id => { s[id] = (s[id] || 0) + 1; }); IC.store.set('seen.' + certId, s); };
  IC.resetSeen = certId => IC.store.del('seen.' + certId);
  function unseenFirst(cert, list, n) {
    const s = IC.seen(cert.id);
    return IC.shuffle(list).sort((a, b) => (s[a.id] || 0) - (s[b.id] || 0)).slice(0, n); // shuffle first = random tie-break; sort is stable
  }

  // ---------- attempts ----------
  const comboOpts = q => q.opts.some(o => /^(i|ii|iii|iv|v|both|neither)\b/i.test(o.trim()));
  IC.createAttempt = (cert, spec, o) => {
    let qs;
    if (spec.qids) qs = spec.qids.map(id => cert.qmap[id]);
    else if (spec.gen === 'blueprint') qs = blueprintDraw(cert, Math.random, Object.assign({}, IC.seen(cert.id))); // least-seen questions first, blueprint unchanged
    else if (spec.gen === 'mixed') qs = unseenFirst(cert, IC.pool(cert), spec.n);
    else if (spec.gen === 'saved') qs = IC.shuffle(IC.bookmarks(cert).map(id => cert.qmap[id]).filter(q => q && q.pool !== false)).slice(0, spec.n);
    else if (spec.gen === 'mistakes') qs = IC.shuffle(IC.wrongQids(cert).map(id => cert.qmap[id]).filter(q => q && q.pool !== false)).slice(0, spec.n);
    else if (spec.gen === 'weak') {
      const st = IC.chapterStats(cert.id);
      const rank = cert.chapters.map(c => ({ n: c.n, acc: st[c.n] && st[c.n].t ? st[c.n].c / st[c.n].t : 0.5 })).sort((a, b) => a.acc - b.acc);
      const picks = rank.slice(0, 2).map(r => r.n); const wrongSet = new Set(IC.wrongQids(cert));
      let cand = IC.shuffle(IC.pool(cert, q => picks.includes(q.ch)));
      cand.sort((a, b) => (wrongSet.has(b.id) ? 1 : 0) - (wrongSet.has(a.id) ? 1 : 0));
      qs = IC.shuffle(cand.slice(0, spec.n));
    }
    else qs = unseenFirst(cert, IC.pool(cert, q => q.ch === spec.ch), spec.n);
    if (spec.shuffleQ) qs = IC.shuffle(qs);
    if (!qs.length) qs = IC.shuffle(IC.pool(cert)).slice(0, spec.n || 10);
    const seenBefore = IC.seen(cert.id); const fresh = qs.filter(q => !seenBefore[q.id]).length;
    IC.markSeen(cert.id, qs.filter(q => q.pool !== false).map(q => q.id));
    const questions = qs.map(q => {
      let perm = q.opts.map((_, i) => i);
      if (spec.shuffleOpts && !comboOpts(q) && !q.noShuffle) perm = IC.shuffle(perm);
      return { id: q.id, perm };
    });
    const exam = o.mode === 'exam';
    return {
      id: 'a' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36),
      cert: cert.id, specId: spec.id, title: spec.title, kind: spec.kind, ch: spec.ch || null,
      name: o.name, mode: o.mode, extra: !!o.extra, started: Date.now(), sim: !!spec.sim && o.mode === 'exam', fresh,
      limit: exam ? Math.round((isGen(spec) ? genMinutes(cert, qs.length) : spec.minutes) * 60 * (o.extra ? 1.25 : 1)) : 0,
      questions, answers: {}, flags: {}, unsure: {}, checked: {}, cur: 0, finished: false, qtv: 1, qt: {}
    };
  };
  IC.isCorrect = (q, ans) => { if (!ans || !ans.length) return false; const a = ans.slice().sort().join(','), c = q.ans.slice().sort().join(','); return a === c; };
  IC.score = (cert, at) => {
    const r = { total: 0, earned: 0, correct: 0, wrong: 0, unanswered: 0, n: at.questions.length, byChapter: {}, byK: {}, byLO: {} };
    at.questions.forEach(it => {
      const q = cert.qmap[it.id]; const pts = IC.points(cert, q); const ans = at.answers[it.id];
      const ok = IC.isCorrect(q, ans); r.total += pts;
      const bc = r.byChapter[q.ch] = r.byChapter[q.ch] || { c: 0, t: 0, ep: 0, tp: 0 };
      const bk = r.byK[q.k] = r.byK[q.k] || { c: 0, t: 0 };
      bc.t++; bc.tp += pts; bk.t++;
      if (!ans || !ans.length) r.unanswered++;
      else if (ok) { r.correct++; r.earned += pts; bc.c++; bc.ep += pts; bk.c++; }
      else r.wrong++;
      if (ok) bc.ok = 1;
    });
    r.pct = r.total ? Math.round((r.earned / r.total) * 1000) / 10 : 0;
    r.passMark = IC.passMark(cert, r.total); r.pass = r.earned >= r.passMark;
    return r;
  };

  IC.attempts = certId => IC.store.get('attempts.' + certId, []);
  IC.saveAttempt = at => { const l = IC.attempts(at.cert).filter(a => a.id !== at.id); l.unshift(at); IC.store.set('attempts.' + at.cert, l.slice(0, 200)); };
  IC.getAttempt = (certId, id) => IC.attempts(certId).find(a => a.id === id);
  IC.activeAttempt = certId => IC.store.get('active.' + certId, null);
  IC.setActive = at => IC.store.set('active.' + at.cert, at);
  IC.clearActive = certId => IC.store.del('active.' + certId);
  IC.bestFor = (certId, specId) => {
    const l = IC.attempts(certId).filter(a => a.specId === specId && a.result);
    if (!l.length) return null; return l.reduce((b, a) => (a.result.pct > b.result.pct ? a : b));
  };
  // ---------- saved (bookmarked) questions: per certification, additive storage key ----------
  IC.bookmarks = cert => { const l = IC.store.get('bookmarks.' + cert.id, []); return Array.isArray(l) ? l.filter(id => cert.qmap[id]) : []; };
  IC.isBookmarked = (cert, id) => IC.bookmarks(cert).includes(id);
  IC.toggleBookmark = (cert, id) => { const l = IC.bookmarks(cert); const i = l.indexOf(id); if (i >= 0) l.splice(i, 1); else l.push(id); IC.store.set('bookmarks.' + cert.id, l); return i < 0; };
  // ---------- readiness (Exam-Simulation evidence only) ----------
  // Evidence = finished, timed Exam-Simulation attempts. Practice / chapter / quick tests never count.
  // Each attempt is weighted by how many of its questions were new to the learner (memorised items prove little).
  const isApp = q => q.k === 'K3' || q.tier === 3;
  IC.readiness = cert => {
    if (!cert.sim) return { available: false, reason: 'The question bank for this certification has not yet been calibrated against the official sample papers, so no exam-readiness verdict can be given. Scores here are practice scores only.' };
    const all = IC.attempts(cert.id).filter(a => a.sim && a.result && a.mode === 'exam');
    const inTime = a => !a.limit || ((a.ended || a.started) - a.started) / 1000 <= a.limit + 5;
    const used = all.filter(inTime).slice(0, 3); const overtime = all.length - all.filter(inTime).length;
    const r = { available: true, n: all.length, used: used.length, overtime, need: 3 };
    if (!used.length) { r.verdict = 'none'; r.title = 'No exam-simulation evidence yet'; r.text = 'Take an Exam Simulation (timed, no feedback until the end). Practice and chapter scores are not evidence of exam readiness.'; return r; }
    let ws = 0, wsum = 0, appE = 0, appT = 0, recE = 0, recT = 0; const loAll = {};
    used.forEach(a => {
      const f = a.questions.length ? (a.fresh == null ? 1 : a.fresh / a.questions.length) : 1; const w = 0.3 + 0.7 * f; ws += w * a.result.pct; wsum += w;
      a.questions.forEach(it => { const q = cert.qmap[it.id]; if (!q) return; const pts = IC.points(cert, q), ok = IC.isCorrect(q, a.answers[it.id]);
        if (isApp(q)) { appT += pts; if (ok) appE += pts; } else { recT += pts; if (ok) recE += pts; } });
    });
    all.forEach(a => a.questions.forEach(it => { const q = cert.qmap[it.id]; if (!q) return; const o = loAll[q.lo] = loAll[q.lo] || { c: 0, t: 0 }; o.t++; if (IC.isCorrect(q, a.answers[it.id])) o.c++; }));
    const los = Math.max(1, Object.keys(loAll).length); /* LOs actually tested in the simulations taken (every LO for a 37-LO paper; a 40-question paper of a larger syllabus samples its LOs) */ const covered = Object.values(loAll).filter(o => o.c / o.t >= 0.6).length;
    r.score = Math.round(ws / wsum * 10) / 10; r.app = appT ? Math.round(appE / appT * 1000) / 10 : null; r.rec = recT ? Math.round(recE / recT * 1000) / 10 : null;
    r.min = Math.min(...used.map(a => a.result.pct)); r.max = Math.max(...used.map(a => a.result.pct)); r.scores = used.map(a => a.result.pct); r.cov = Math.round(covered / los * 100);
    r.freshPct = Math.round(used.reduce((s, a) => s + (a.fresh == null ? a.questions.length : a.fresh), 0) / used.reduce((s, a) => s + a.questions.length, 0) * 100);
    const pass = cert.exam.passPercent;
    r.index = Math.round(0.5 * r.score + 0.2 * (r.app == null ? r.score : r.app) + 0.15 * r.cov + 0.15 * r.min);
    const appWeak = r.app != null && r.app < 60, recStrong = r.rec != null && r.rec >= 75;
    if (r.score < pass || r.min < pass - 5 || appWeak) {
      r.verdict = 'not'; r.title = 'Not yet exam-ready';
      r.text = appWeak && recStrong ? 'You recognise the content but do not yet apply it: recall items are strong while scenario/application items are below 60%. This is the gap the real exam exposes.'
        : r.score < pass ? 'Your weighted simulation score is below the ' + pass + '% pass mark.'
        : appWeak ? 'Scenario/application items are below 60%.' : 'One recent simulation was clearly below the pass mark - results are not consistent yet.';
    } else if (used.length < r.need) { r.verdict = 'early'; r.title = 'Promising, not enough evidence yet'; r.text = used.length + ' of ' + r.need + ' timed simulations completed. A readiness verdict needs at least ' + r.need + '.'; }
    else if (r.score < pass + 10 || r.cov < 85 || (r.app != null && r.app < 65) || r.freshPct < 60) {
      r.verdict = 'borderline'; r.title = 'Borderline';
      r.text = r.freshPct < 60 ? 'Many questions in these simulations were already familiar, so the score may overstate your readiness. Use the random simulation for unseen questions.'
        : r.cov < 85 ? 'Some Learning Objectives are still below 60% in simulations.' : 'Pass-level but with little margin (aim for ' + (pass + 10) + '%+ with scenario/application accuracy of 65%+).';
    } else { r.verdict = 'ready'; r.title = 'Exam-ready on current evidence'; r.text = 'Consistent, timed, pass-level results with strong scenario/application accuracy and broad Learning Objective coverage. No simulation can guarantee the live exam result.'; }
    return r;
  };
  IC.chapterStats = certId => {
    const st = {};
    IC.attempts(certId).forEach(a => { if (!a.result) return; Object.entries(a.result.byChapter).forEach(([ch, v]) => { const s = st[ch] = st[ch] || { c: 0, t: 0 }; s.c += v.c; s.t += v.t; }); });
    return st;
  };
})();
