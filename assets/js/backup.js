/* iCertified – progress backup (export / import). Everything stays on the device: no upload, no server. */
(function () {
  const IC = window.IC; const { esc, icon } = IC;
  const PREFIX = 'icert.', SNAP = 'icert.prebackup', FORMAT = 1;
  const MAX_BYTES = 4 * 1024 * 1024, MAX_KEYS = 400;
  const ok = k => typeof k === 'string' && k.indexOf(PREFIX) === 0 && k !== SNAP && k.length < 120 && !/__proto__|constructor|prototype/.test(k);

  function localKeys() { const out = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (ok(k)) out.push(k); } } catch (e) { /* blocked */ } return out; }
  IC.backupData = () => { const data = {}; localKeys().forEach(k => { data[k] = localStorage.getItem(k); }); return data; };
  IC.backupFile = () => JSON.stringify({ app: 'iCertified', format: FORMAT, version: window.ICVER || '', exported: new Date().toISOString(), data: IC.backupData() }, null, 1);

  // Validate a backup text. Returns {ok:true, data, keys, attempts} or {ok:false, error}. Nothing is written here.
  IC.parseBackup = text => {
    if (typeof text !== 'string' || !text.trim()) return { ok: false, error: 'The file is empty.' };
    if (text.length > MAX_BYTES) return { ok: false, error: 'The file is too large to be an iCertified backup.' };
    let j; try { j = JSON.parse(text); } catch (e) { return { ok: false, error: 'This is not a valid backup file (it could not be read as JSON).' }; }
    if (!j || j.app !== 'iCertified' || typeof j.data !== 'object' || j.data === null || Array.isArray(j.data)) return { ok: false, error: 'This file is not an iCertified backup.' };
    if (j.format !== FORMAT) return { ok: false, error: 'This backup was made by an unsupported version of iCertified.' };
    const keys = Object.keys(j.data); if (!keys.length) return { ok: false, error: 'The backup contains no progress.' };
    if (keys.length > MAX_KEYS) return { ok: false, error: 'The backup contains too many entries.' };
    const data = {}; let attempts = 0;
    for (const k of keys) {
      if (!ok(k)) return { ok: false, error: 'The backup contains an entry that does not belong to iCertified.' };
      const v = j.data[k]; if (typeof v !== 'string') return { ok: false, error: 'The backup is damaged (an entry has the wrong type).' };
      let parsed; try { parsed = JSON.parse(v); } catch (e) { return { ok: false, error: 'The backup is damaged (an entry cannot be read).' }; }
      if (/^icert\.attempts\./.test(k)) { if (!Array.isArray(parsed)) return { ok: false, error: 'The backup is damaged (attempt list).' }; attempts += parsed.length; }
      data[k] = v;
    }
    return { ok: true, data, keys: keys.length, attempts, exported: j.exported || '' };
  };

  // Replace this device's progress with the backup. The current progress is first copied into a restore point.
  IC.applyBackup = parsed => {
    const before = IC.backupData();
    try {
      localStorage.setItem(SNAP, JSON.stringify({ at: new Date().toISOString(), data: before }));
      localKeys().forEach(k => localStorage.removeItem(k));
      Object.keys(parsed.data).forEach(k => localStorage.setItem(k, parsed.data[k]));
    } catch (e) {
      try { localKeys().forEach(k => localStorage.removeItem(k)); Object.keys(before).forEach(k => localStorage.setItem(k, before[k])); } catch (e2) { /* ignore */ }
      return { ok: false, error: 'Your browser could not store the backup (storage full or blocked). Your existing progress was kept.' };
    }
    return { ok: true };
  };
  IC.hasRestorePoint = () => { try { return !!localStorage.getItem(SNAP); } catch (e) { return false; } };
  IC.restorePoint = () => {
    try {
      const s = JSON.parse(localStorage.getItem(SNAP) || 'null'); if (!s || !s.data) return { ok: false, error: 'No restore point.' };
      localKeys().forEach(k => localStorage.removeItem(k)); Object.keys(s.data).forEach(k => { if (ok(k)) localStorage.setItem(k, s.data[k]); });
      localStorage.removeItem(SNAP); return { ok: true };
    } catch (e) { return { ok: false, error: 'The restore point could not be read.' }; }
  };

  IC.backupCardHtml = () => {
    const last = IC.store.get('lastBackup', ''); const n = localKeys().length;
    return `<section class="ic-card pad mt-4" id="backupCard" aria-labelledby="bkH"><h5 id="bkH" class="mb-1">${icon('shield', 18)} Back up your progress</h5>
      <p class="text-muted small mb-3">Your progress (name, results, study ticks, flashcards, saved questions) lives only in this browser. Clearing browser data, using a private window or changing device loses it. Save a backup file now and then, and import it to continue on another device. The file stays on your device; nothing is uploaded.</p>
      <div class="d-flex flex-wrap gap-2 align-items-center"><button class="btn btn-primary" data-bk="export" ${n ? '' : 'disabled'}>Download backup</button><button class="btn btn-soft" data-bk="import">Import backup…</button>${IC.hasRestorePoint() ? '<button class="btn btn-soft" data-bk="undo">Undo last import</button>' : ''}<input type="file" id="bkFile" accept="application/json,.json" hidden aria-label="Choose a backup file">
      <span class="small text-muted" id="bkInfo">${last ? 'Last backup downloaded: ' + esc(IC.fmtDate(last)) : n ? 'No backup downloaded yet.' : 'Nothing to back up yet.'}</span></div>
      <div class="small text-muted mt-2">Importing replaces the progress on this device with the file. The current progress is kept as a restore point so the import can be undone.</div></section>`;
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-bk]'); if (!b) return; e.preventDefault();
    const a = b.dataset.bk;
    if (a === 'export') {
      const blob = new Blob([IC.backupFile()], { type: 'application/json' }); const u = URL.createObjectURL(blob);
      const d = new Date(); const p = n => String(n).padStart(2, '0');
      const l = document.createElement('a'); l.href = u; l.download = `icertified-backup-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}.json`; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000);
      IC.store.set('lastBackup', Date.now()); const i = IC.$('#bkInfo'); if (i) i.textContent = 'Last backup downloaded: ' + IC.fmtDate(Date.now());
      IC.toast('Backup downloaded.', 'success');
    } else if (a === 'import') { const f = IC.$('#bkFile'); if (f) { f.value = ''; f.click(); } }
    else if (a === 'undo') {
      const m = IC.modal(`<div class="modal-header border-0"><h5 class="modal-title">Undo the last import?</h5></div><div class="modal-body text-muted">This puts back the progress that was on this device before the import.</div><div class="modal-footer border-0"><button class="btn btn-soft" data-bs-dismiss="modal">Cancel</button><button class="btn btn-primary" id="bkUndoOk">Undo import</button></div>`);
      IC.$('#bkUndoOk', m.el).onclick = () => { const r = IC.restorePoint(); m.hide(); if (r.ok) { IC.toast('Previous progress restored.', 'success'); IC.route(); } else IC.toast(r.error, 'danger'); };
    }
  });
  document.addEventListener('change', e => {
    const f = e.target; if (!f || f.id !== 'bkFile' || !f.files || !f.files[0]) return;
    const file = f.files[0]; if (file.size > MAX_BYTES) return IC.toast('That file is too large to be an iCertified backup.', 'danger');
    const rd = new FileReader();
    rd.onerror = () => IC.toast('The file could not be read.', 'danger');
    rd.onload = () => {
      const p = IC.parseBackup(String(rd.result));
      if (!p.ok) return IC.toast(p.error, 'danger');
      const m = IC.modal(`<div class="modal-header border-0"><h5 class="modal-title">Import this backup?</h5></div><div class="modal-body"><p class="mb-2">The file contains ${p.keys} saved item${p.keys === 1 ? '' : 's'} and ${p.attempts} completed test${p.attempts === 1 ? '' : 's'}${p.exported ? ', saved ' + esc(IC.fmtDate(p.exported)) : ''}.</p><p class="text-muted mb-0"><b>Importing replaces the progress on this device.</b> The current progress is kept as a restore point, and you can undo the import afterwards.</p></div><div class="modal-footer border-0"><button class="btn btn-soft" data-bs-dismiss="modal">Cancel</button><button class="btn btn-primary" id="bkOk">Import and replace</button></div>`);
      IC.$('#bkOk', m.el).onclick = () => { const r = IC.applyBackup(p); m.hide(); if (r.ok) { IC.toast('Backup imported.', 'success'); location.hash = '#/learning'; IC.route(); } else IC.toast(r.error, 'danger'); };
    };
    rd.readAsText(file);
  });
})();
