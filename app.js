'use strict';

(() => {
  const calc = window.PlTaxCalc;
  const el = id => document.getElementById(id);

  const STORAGE_KEY = calc.STORAGE_KEY;
  const LANG_KEY = 'pl-uop-vs-b2b.language';
  const SCHEMA_VERSION = calc.SCHEMA_VERSION;

  const language = el('language');
  const dialog = document.querySelector('dialog');
  const toast = el('toast');
  const toastText = el('toastText');
  const toastUndo = el('toastUndo');

  let toastTimer = 0;
  let undoSnapshot = null;
  let activeTab = 'inputs';
  let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
  try { choice ||= matchLanguage(localStorage.getItem(LANG_KEY)); } catch {}

  function showToast(message, undoState = null, durationMs = 2400) {
    if (!toast) return;
    clearTimeout(toastTimer);
    undoSnapshot = undoState ? { ...undoState } : null;
    toastText.textContent = String(message ?? '');
    toastUndo.hidden = !undoSnapshot;
    if (typeof toast.showPopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
      try { toast.showPopover(); } catch {}
    }
    toast.classList.add('show');
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
      undoSnapshot = null;
      if (typeof toast.hidePopover === 'function') {
        try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
      }
    }, durationMs);
  }

  function defaultState() {
    return calc.normalizeState({
      taxYear: 2026,
      compareMode: 'sameAmount',
      monthlyGrossGr: 1500000,
      b2bCostsGr: 0,
      uopKup: 250,
      b2bForm: 'ryczalt',
      ryczaltRate: 12,
      b2bZusTier: 'duzy',
      b2bChorobowe: true,
      uopPpk: false,
      uopPit0: false,
      uopKup50Pct: 0,
      b2bVacationDays: 0
    });
  }

  function loadState() {
    const fromHash = calc.decodeShareHash(location.hash);
    if (fromHash) return fromHash;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const migrated = calc.migrateState ? calc.migrateState(parsed) : parsed;
        if (migrated && typeof migrated === 'object') {
          return calc.normalizeState(migrated);
        }
      }
    } catch {}
    return defaultState();
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        schemaVersion: SCHEMA_VERSION,
        ...state
      }));
    } catch {}
  }

  function currentLang() {
    return choice || detectLanguage(navigator.languages, navigator.language);
  }

  function getStrings() {
    return messages[currentLang()] || messages.en;
  }

  el('version').textContent = RELEASE;
  language.add(new Option('', 'auto'));
  for (const [code, text] of Object.entries(messages)) {
    language.add(new Option(text.name, code));
  }

  function translate() {
    const code = currentLang();
    const t = messages[code] || messages.en;
    document.documentElement.lang = code;
    document.documentElement.dir = 'ltr';
    language.options[0].textContent = t.auto;
    language.value = choice || 'auto';
    for (const id of ['language', 'help', 'close']) {
      const node = el(id);
      if (node) node.setAttribute('aria-label', t[id]);
    }
    for (const node of document.querySelectorAll('[data-text]')) {
      const key = node.dataset.text;
      if (t[key] !== undefined) node.textContent = t[key];
    }
    const moreApps = el('moreApps');
    if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
    const fb = el('feedback');
    if (fb) {
      const ver = typeof RELEASE === 'string' ? RELEASE : '';
      const params = new URLSearchParams({ app: 'pl-uop-vs-b2b', v: ver, lang: code });
      fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
    }
    render();
  }

  language.onchange = () => {
    choice = matchLanguage(language.value);
    try {
      if (choice) localStorage.setItem(LANG_KEY, choice);
      else localStorage.removeItem(LANG_KEY);
    } catch {}
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
    translate();
  };
  window.addEventListener('languagechange', () => {
    if (!choice) translate();
  });

  el('help').onclick = () => dialog.showModal();

  // Cross-year review warning banner (R130)
  const lawWarning = el('lawWarning');
  if (lawWarning) {
    lawWarning.hidden = !calc.isLawReviewDue();
  }

  function syncControlsFromState(updateTextInputs = true) {
    el('modeSameBtn').classList.toggle('is-selected', state.compareMode === 'sameAmount');
    el('modeEmployerBtn').classList.toggle('is-selected', state.compareMode === 'employerCost');
    el('amountLabel').dataset.text = state.compareMode === 'employerCost'
      ? 'amountLabelEmployer'
      : 'amountLabelSame';

    if (updateTextInputs) {
      el('amountInput').value = calc.formatInputPln(state.monthlyGrossGr);
      el('b2bCostsInput').value = calc.formatInputPln(state.b2bCostsGr);
    }

    el('taxYearSelect').value = String(state.taxYear);
    el('uopKupSelect').value = String(state.uopKup);
    el('b2bFormSelect').value = state.b2bForm;
    el('ryczaltRateSelect').value = String(state.ryczaltRate);
    el('ryczaltRateWrap').hidden = state.b2bForm !== 'ryczalt';
    el('b2bZusSelect').value = state.b2bZusTier;
    el('b2bChoroboweCheck').checked = state.b2bChorobowe;
    el('b2bChoroboweCheck').disabled = state.b2bZusTier === 'ulga';
    el('uopPpkCheck').checked = state.uopPpk;
    el('uopPit0Check').checked = state.uopPit0;
    el('uopKup50Select').value = String(state.uopKup50Pct);
    el('b2bVacationInput').value = String(state.b2bVacationDays);

    for (const btn of document.querySelectorAll('.preset-btn')) {
      const presetGr = Number(btn.dataset.preset) * 100;
      btn.classList.toggle('is-active', presetGr === state.monthlyGrossGr);
    }
  }

  function makeCell(text, cls = '') {
    const td = document.createElement('td');
    td.textContent = text;
    if (cls) td.className = cls;
    return td;
  }

  function formatSignedPln(diffGr, lang) {
    if (diffGr > 0) return '+' + calc.formatPln(diffGr, lang);
    if (diffGr < 0) return '−' + calc.formatPln(Math.abs(diffGr), lang);
    return calc.formatPln(0, lang);
  }

  function render() {
    const lang = currentLang();
    const t = getStrings();
    const res = calc.computeComparison(state);

    el('amountLabel').textContent = t[state.compareMode === 'employerCost' ? 'amountLabelEmployer' : 'amountLabelSame'];

    const absMonthDiff = calc.formatPln(Math.abs(res.monthlyDiffGr), lang);
    const signedYearDiff = formatSignedPln(Math.abs(res.annualDiffGr), lang);
    let headline = t.verdictTie;
    if (res.winner === 'b2b') {
      headline = t.verdictB2bWins.replace('{diff}', absMonthDiff);
    } else if (res.winner === 'uop') {
      headline = t.verdictUopWins.replace('{diff}', absMonthDiff);
    }
    const subline = t.verdictAnnualSub.replace('{diffYear}', signedYearDiff);

    el('verdictHeadline').textContent = headline;
    el('verdictSubline').textContent = subline;
    el('verdictBanner').classList.toggle('is-uop-win', res.winner === 'uop');

    el('mobileVerdict').textContent = headline;
    el('mobileSub').textContent = `UoP ${calc.formatPln(res.uop.monthlyNet, lang, 0)} · B2B ${calc.formatPln(res.b2b.monthlyNet, lang, 0)}`;

    const b2bLabel = state.b2bForm === 'ryczalt'
      ? `B2B · ${t.formRyczaltShort} ${state.ryczaltRate}%`
      : state.b2bForm === 'liniowy'
        ? `B2B · ${t.formLiniowyShort}`
        : `B2B · ${t.formSkalaShort}`;
    el('b2bCardTitle').textContent = b2bLabel;

    el('uopMonthlyNet').textContent = calc.formatPln(res.uop.monthlyNet, lang);
    el('uopAnnualNet').textContent = calc.formatPln(res.uop.annualNet, lang);
    el('uopEmployerCost').textContent = calc.formatPln(res.uop.monthlyEmployerCost, lang);
    el('uopBurdenBadge').textContent = `${res.uop.effectiveBurdenPct.toFixed(1)}%`;

    el('b2bMonthlyNet').textContent = calc.formatPln(res.b2b.monthlyNet, lang);
    el('b2bAnnualNet').textContent = calc.formatPln(res.b2b.annualNet, lang);
    el('b2bInvoiceDisplay').textContent = calc.formatPln(res.b2b.monthlyRevenue, lang);
    el('b2bBurdenBadge').textContent = `${res.b2b.effectiveBurdenPct.toFixed(1)}%`;

    // Flags row (thresholds & adjustments)
    const flags = [];
    if (res.uop.zusCapMonth) {
      flags.push(t.note30xCap.replace('{m}', String(res.uop.zusCapMonth)));
    }
    if (res.uop.pit32Crossed || res.b2b.pit32Crossed) {
      flags.push(t.notePit32);
    }
    if (res.b2b.healthTier) {
      flags.push(t.noteRyczaltTier.replace('{tier}', t[res.b2b.healthTier]));
    }
    if (state.b2bVacationDays > 0) {
      flags.push(t.noteVacation.replace('{d}', String(state.b2bVacationDays)));
    }

    const flagsRow = el('flagsRow');
    flagsRow.textContent = '';
    for (const msg of flags) {
      const span = document.createElement('span');
      span.className = 'flag-pill';
      span.textContent = msg;
      flagsRow.append(span);
    }
    flagsRow.hidden = flags.length === 0;

    // Breakdown table
    const tbody = el('breakdownBody');
    tbody.textContent = '';
    const rows = [
      [t.rowGross, res.uop.monthlyGross, res.b2b.monthlyRevenue, res.b2b.annualRevenue - res.uop.annualGross, false],
      [t.rowCosts, 0, res.b2b.monthlyCosts, res.b2b.annualCosts, false],
      [t.rowZusSocial, res.uop.monthlyEmpZus, res.b2b.monthlyZusTotal, res.b2b.annualZusTotal - res.uop.annualEmpZus, false],
      [t.rowHealth, res.uop.monthlyHealth, res.b2b.monthlyHealth, res.b2b.annualHealth - res.uop.annualHealth, false],
      [t.rowPit, res.uop.monthlyPit, res.b2b.monthlyPit, res.b2b.annualPit - res.uop.annualPit, false],
      ...(state.uopPpk ? [[t.rowPpk, res.uop.monthlyPpkEmp, 0, -res.uop.annualPpkEmp, false]] : []),
      [t.rowNet, res.uop.monthlyNet, res.b2b.monthlyNet, res.annualDiffGr, true],
      [t.rowEmployerCost, res.uop.monthlyEmployerCost, res.b2b.monthlyRevenue, res.b2b.annualRevenue - res.uop.annualEmployerCost, false]
    ];

    for (const [label, uopMo, b2bMo, diffYr, isTotal] of rows) {
      const tr = document.createElement('tr');
      if (isTotal) tr.className = 'is-total';
      tr.append(makeCell(label));
      tr.append(makeCell(calc.formatPln(uopMo, lang), 'num'));
      tr.append(makeCell(calc.formatPln(b2bMo, lang), 'num'));
      const diffCls = isTotal
        ? (diffYr > 0 ? 'num pos' : diffYr < 0 ? 'num neg' : 'num')
        : 'num';
      tr.append(makeCell(formatSignedPln(diffYr, lang), diffCls));
      tbody.append(tr);
    }

    // Regime comparison matrix
    const mbody = el('matrixBody');
    mbody.textContent = '';
    for (const item of res.matrix) {
      const tr = document.createElement('tr');
      if (item.id === state.b2bForm) tr.className = 'is-selected-regime';
      const regimeName = item.id === 'ryczalt'
        ? `${t[item.labelKey]} ${item.rate}%`
        : t[item.labelKey];
      const diffMo = item.result.monthlyNet - res.uop.monthlyNet;
      tr.append(makeCell(regimeName));
      const netMoTd = makeCell('', 'num');
      const netMoSpan = document.createElement('span');
      netMoSpan.textContent = calc.formatPln(item.result.monthlyNet, lang);
      const netYrSub = document.createElement('span');
      netYrSub.className = 'sub-cell-yr';
      netYrSub.textContent = `12m: ${calc.formatPln(item.result.annualNet, lang, 0)}`;
      netMoTd.append(netMoSpan, netYrSub);
      tr.append(netMoTd);
      tr.append(makeCell(calc.formatPln(item.result.annualNet, lang), 'num col-hide-sm'));
      tr.append(makeCell(formatSignedPln(diffMo, lang), diffMo > 0 ? 'num pos' : diffMo < 0 ? 'num neg' : 'num'));
      tr.append(makeCell(`${item.result.effectiveBurdenPct.toFixed(1)}%`, 'num'));
      mbody.append(tr);
    }

    const now = new Date();
    el('printDate').textContent = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }

  function applyState(next, updateInputs = true) {
    state = calc.normalizeState(next);
    saveState();
    syncControlsFromState(updateInputs);
    render();
  }

  function setTab(tab) {
    activeTab = tab === 'results' ? 'results' : 'inputs';
    el('tabInputs').setAttribute('aria-selected', String(activeTab === 'inputs'));
    el('tabResults').setAttribute('aria-selected', String(activeTab === 'results'));
    el('panelInputs').classList.toggle('is-active', activeTab === 'inputs');
    el('panelResults').classList.toggle('is-active', activeTab === 'results');
    const stickyBar = el('mobileStickyBar');
    if (stickyBar) stickyBar.hidden = activeTab === 'results';
  }

  el('tabInputs').onclick = () => setTab('inputs');
  el('tabResults').onclick = () => setTab('results');
  el('mobileJumpResults').onclick = () => setTab('results');

  el('modeSameBtn').onclick = () => applyState({ ...state, compareMode: 'sameAmount' });
  el('modeEmployerBtn').onclick = () => applyState({ ...state, compareMode: 'employerCost' });

  el('amountInput').oninput = e => {
    const gr = calc.parsePlnGrosze(e.target.value);
    applyState({ ...state, monthlyGrossGr: gr }, false);
  };
  el('amountInput').onblur = () => {
    el('amountInput').value = calc.formatInputPln(state.monthlyGrossGr);
  };

  for (const btn of document.querySelectorAll('.preset-btn')) {
    btn.onclick = () => {
      const gr = Number(btn.dataset.preset) * 100;
      applyState({ ...state, monthlyGrossGr: gr }, true);
    };
  }

  el('b2bCostsInput').oninput = e => {
    const gr = calc.parsePlnGrosze(e.target.value, 200000000);
    applyState({ ...state, b2bCostsGr: gr }, false);
  };
  el('b2bCostsInput').onblur = () => {
    el('b2bCostsInput').value = calc.formatInputPln(state.b2bCostsGr);
  };

  el('taxYearSelect').onchange = e => applyState({ ...state, taxYear: Number(e.target.value) });
  el('uopKupSelect').onchange = e => applyState({ ...state, uopKup: Number(e.target.value) });
  el('b2bFormSelect').onchange = e => applyState({ ...state, b2bForm: e.target.value });
  el('ryczaltRateSelect').onchange = e => applyState({ ...state, ryczaltRate: Number(e.target.value) });
  el('b2bZusSelect').onchange = e => applyState({ ...state, b2bZusTier: e.target.value });
  el('b2bChoroboweCheck').onchange = e => applyState({ ...state, b2bChorobowe: e.target.checked });
  el('uopPpkCheck').onchange = e => applyState({ ...state, uopPpk: e.target.checked });
  el('uopPit0Check').onchange = e => applyState({ ...state, uopPit0: e.target.checked });
  el('uopKup50Select').onchange = e => applyState({ ...state, uopKup50Pct: Number(e.target.value) });
  el('b2bVacationInput').oninput = e => applyState({ ...state, b2bVacationDays: Number(e.target.value) }, false);

  el('loadSampleBtn').onclick = () => {
    const prev = { ...state };
    applyState(defaultState(), true);
    showToast(getStrings().sampleLoaded, prev);
  };

  el('resetBtn').onclick = () => {
    const prev = { ...state };
    applyState(calc.normalizeState({
      taxYear: 2026,
      compareMode: 'sameAmount',
      monthlyGrossGr: 1000000,
      b2bCostsGr: 0,
      uopKup: 250,
      b2bForm: 'ryczalt',
      ryczaltRate: 12,
      b2bZusTier: 'duzy',
      b2bChorobowe: true,
      uopPpk: false,
      uopPit0: false,
      uopKup50Pct: 0,
      b2bVacationDays: 0
    }), true);
    showToast(getStrings().resetDone, prev);
  };

  toastUndo.onclick = () => {
    if (!undoSnapshot) return;
    const restored = { ...undoSnapshot };
    undoSnapshot = null;
    clearTimeout(toastTimer);
    toast.classList.remove('show');
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
    applyState(restored, true);
  };

  el('printBtn').onclick = () => {
    window.print();
  };

  el('shareBtn').onclick = async () => {
    const lang = currentLang();
    const t = getStrings();
    const res = calc.computeComparison(state);
    const hash = calc.encodeShareHash(state);
    const base = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const url = base ? base + hash : '';
    const headline = el('verdictHeadline').textContent;
    const line = `${t.appTitle} (${state.taxYear}): ${t.uopCardTitle} ${calc.formatPln(res.uop.monthlyNet, lang)} vs B2B ${calc.formatPln(res.b2b.monthlyNet, lang)} → ${headline}`;
    const summary = url ? `${line}\n${url}` : line;

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title: document.title, text: line, url } : { title: document.title, text: line });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };

  // Safe reload hook for site.js update checker
  window.isSafeToReload = () => {
    const active = document.activeElement;
    return !(active && (active.tagName === 'INPUT' || active.tagName === 'SELECT'));
  };

  // Help dialog "Share this app" button (safe clipboard fallback without native prompt)
  const helpShareBtn = el('helpShareApp');
  if (helpShareBtn && !helpShareBtn.dataset.boundShareApp) {
    helpShareBtn.dataset.boundShareApp = '1';
    helpShareBtn.addEventListener('click', async () => {
      const t = getStrings();
      const u = (location.protocol === 'http:' || location.protocol === 'https:')
        ? (location.origin + location.pathname)
        : location.href;
      const title = document.title || '';
      if (typeof navigator.share === 'function') {
        try {
          await navigator.share({ title, url: u });
          return;
        } catch (e) {
          if (e && e.name === 'AbortError') return;
        }
      }
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(u);
          showToast(t.shareCopied);
          return;
        } catch {}
      }
      try {
        const area = document.createElement('textarea');
        area.value = u;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.append(area);
        area.select();
        const ok = document.execCommand('copy');
        area.remove();
        showToast(ok ? t.shareCopied : t.shareFailed);
      } catch {
        showToast(t.shareFailed);
      }
    });
  }

  syncControlsFromState(true);
  translate();
})();

/* taione-share-result-v1 */
;(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  function getFields() {
    var form = document.querySelector('main form') || document.querySelector('form') || document.querySelector('main') || document.body;
    if (!form) return [];
    var out = [];
    var nodes = form.querySelectorAll('input, select');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.id || el.id === 'langSelect' || el.id === 'manualCopyArea' || el.id === 'manualCopyInput') continue;
      if (el.type === 'hidden' || el.type === 'file' || el.type === 'button' || el.type === 'submit' || el.type === 'reset') continue;
      out.push(el);
    }
    return out;
  }
  function encodeState() {
    var fields = getFields();
    var obj = {};
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === 'checkbox') obj[el.id] = el.checked ? 1 : 0;
      else if (el.type === 'radio') { if (el.checked) obj[el.id] = 1; }
      else if (el.value !== '') obj[el.id] = el.value;
    }
    try { return encodeURIComponent(JSON.stringify(obj)); } catch (_) { return ''; }
  }
  function applyHashState() {
    var h = location.hash || '';
    if (h.indexOf('#s=') !== 0) return;
    var raw = h.slice(3);
    if (!raw || raw.length > 4096) return;
    var data;
    try { data = JSON.parse(decodeURIComponent(raw)); } catch (_) { return; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return;
    var fields = getFields();
    var changed = false;
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!Object.prototype.hasOwnProperty.call(data, el.id)) continue;
      var val = data[el.id];
      if (el.type === 'checkbox') {
        el.checked = Boolean(val);
        el.dispatchEvent(new Event('change', { bubbles: true }));
        changed = true;
      } else if (el.type === 'radio') {
        if (val) { el.checked = true; el.dispatchEvent(new Event('change', { bubbles: true })); changed = true; }
      } else if (typeof val === 'string' || typeof val === 'number') {
        el.value = String(val);
        el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
        changed = true;
      }
    }
    if (changed && typeof window.recalc === 'function') { try { window.recalc(); } catch (_) {} }
  }
  function buildSummary() {
    var lines = [document.title || 'TaiOne'];
    for (var i = 0; i < 4; i++) {
      var v = document.getElementById('kpi' + i + 'Val');
      if (!v) continue;
      var txt = (v.textContent || '').trim();
      if (!txt || txt === '—' || txt === '-') continue;
      var card = v.closest('.kpi, .kpi-card, .metric, div');
      var lblEl = card ? card.querySelector('.kpi-label, .label, dt, small, span') : null;
      var lbl = lblEl && lblEl !== v ? (lblEl.textContent || '').trim() : '';
      lines.push(lbl ? (lbl + ': ' + txt) : txt);
    }
    if (lines.length === 1) {
      var dts = document.querySelectorAll('main dt');
      for (var j = 0; j < Math.min(4, dts.length); j++) {
        var dd = dts[j].nextElementSibling;
        if (dd && dd.tagName === 'DD' && (dd.textContent || '').trim() && (dd.textContent || '').trim() !== '—') {
          lines.push((dts[j].textContent || '').trim() + ': ' + (dd.textContent || '').trim());
        }
      }
    }
    var isHttp = /^https?:$/.test(location.protocol);
    var url = '';
    if (isHttp) {
      var enc = encodeState();
      url = location.origin + location.pathname + (location.search || '') + (enc ? '#s=' + enc : '');
      lines.push(url);
    }
    return { title: document.title || 'TaiOne', text: lines.join('\n'), url: url };
  }
  function getMsg(key, fallback) {
    var lang = document.documentElement.lang || 'en';
    var M = (typeof messages === 'object' && messages) ? messages : (window.messages || null);
    if (M) {
      var d = M[lang] || M[lang.split('-')[0]] || M.en;
      if (d && d[key]) return d[key];
    }
    return fallback;
  }
  function initShareResult() {
    applyHashState();
    var btn = document.getElementById('shareResultBtn');
    if (!btn) return;
    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && typeof MutationObserver !== 'undefined') {
      btn.disabled = !!copyBtn.disabled;
      new MutationObserver(function () { btn.disabled = !!copyBtn.disabled; })
        .observe(copyBtn, { attributes: true, attributeFilter: ['disabled'] });
    }
    btn.addEventListener('click', function () {
      var payload = buildSummary();
      if (navigator.share) {
        var shareData = payload.url ? { title: payload.title, text: payload.text, url: payload.url } : { title: payload.title, text: payload.text };
        navigator.share(shareData).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          fallbackCopy(payload.text, btn);
        });
        return;
      }
      fallbackCopy(payload.text, btn);
    });
  }
  function fallbackCopy(text, btn) {
    var orig = btn.textContent;
    var okMsg = getMsg('shareCopied', 'Copied');
    var showOk = function () {
      btn.textContent = okMsg;
      setTimeout(function () { btn.textContent = getMsg('shareResult', orig); }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showOk).catch(function () { showManual(text); });
    } else {
      showManual(text);
    }
  }
  function showManual(text) {
    var box = document.getElementById('manualCopyBox');
    var area = document.getElementById('manualCopyArea') || document.getElementById('manualCopyInput');
    if (box && area) {
      area.value = text;
      box.hidden = false;
      area.focus();
      area.select();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(initShareResult, 0); });
  else setTimeout(initShareResult, 0);
})();
