'use strict';

// Single-engine UMD adapter backed directly by CalculatorKit + CalculatorDescriptor.
// Zero duplicated statutory formulas: all tax, ZUS, health, and 12-month cap calculations
// run inside the deterministic BigInt DAG engine (calc-kit.js + calc-descriptor.js).
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.PlTaxCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, root => {
  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('pl-uop-vs-b2b: calc-kit.js and calc-descriptor.js must load before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    region: DESC.LAW_META.region,
    taxYear: DESC.LAW_META.taxYear,
    effectiveFrom: DESC.LAW_META.effectiveFrom,
    reviewDue: DESC.LAW_META.reviewDue,
    authority: DESC.LAW_META.authority,
    officialUrl: DESC.LAW_META.officialUrl
  });

  function buildYearParam(year, raw) {
    const t = raw.ryczaltHealthTiers;
    return Object.freeze({
      year,
      minWageGr: Number(raw.minWageGr),
      zus30LimitGr: Number(raw.zus30LimitGr),
      minHealthGr: Number(raw.minHealthGr),
      liniowyHealthDeductCapGr: Number(raw.liniowyHealthDeductCapGr),
      ryczaltHealthMonthlyGr: Object.freeze({
        upTo60k: Number(t[0].monthlyGr),
        to300k: Number(t[1].monthlyGr),
        over300k: Number(t[2].monthlyGr)
      }),
      zusMonthlyGr: Object.freeze({
        ulga: Object.freeze({
          spoleczne: Number(raw.zusMonthly.ulga.baseSpoleczne),
          chorobowa: Number(raw.zusMonthly.ulga.chorobowa),
          fp: Number(raw.zusMonthly.ulga.fp)
        }),
        preferencyjny: Object.freeze({
          spoleczne: Number(raw.zusMonthly.preferencyjny.baseSpoleczne),
          chorobowa: Number(raw.zusMonthly.preferencyjny.chorobowa),
          fp: Number(raw.zusMonthly.preferencyjny.fp)
        }),
        duzy: Object.freeze({
          spoleczne: Number(raw.zusMonthly.duzy.baseSpoleczne),
          chorobowa: Number(raw.zusMonthly.duzy.chorobowa),
          fp: Number(raw.zusMonthly.duzy.fp)
        })
      })
    });
  }

  const YEAR_PARAMS = Object.freeze({
    2026: buildYearParam(2026, DESC.params.pl2026),
    2025: buildYearParam(2025, DESC.params.pl2025)
  });

  const P26 = DESC.params.pl2026;
  const PIT_CONSTANTS = Object.freeze({
    skalaThresholdGr: Number(P26.skalaThresholdGr),
    skalaReducingAnnualGr: Number(P26.skalaReducingAnnualGr),
    pit0LimitAnnualGr: Number(P26.pit0LimitAnnualGr),
    kup50LimitAnnualGr: Number(P26.kup50LimitAnnualGr),
    solidarityThresholdGr: Number(P26.solidarityThresholdGr),
    ryczaltTier1Gr: Number(P26.ryczaltHealthTiers[0].max),
    ryczaltTier2Gr: Number(P26.ryczaltHealthTiers[1].max),
    workingDaysPerYear: 252
  });

  const RYCZALT_RATES = Object.freeze(
    DESC.inputs.find(i => i.id === 'ryczaltRate').options.map(Number)
  );

  const STORAGE_KEY = 'pl-uop-vs-b2b.state.v1';
  const SCHEMA_VERSION = 2;

  function parseIsoDateUtc(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso ?? '').trim());
    if (!m) return NaN;
    return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  function isLawReviewDue(nowMs = Date.now()) {
    const dueUtc = parseIsoDateUtc(LAW_META.reviewDue);
    if (!Number.isFinite(dueUtc)) return false;
    const d = new Date(nowMs);
    const todayUtc = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
    return todayUtc > dueUtc;
  }

  function parsePlnGrosze(raw, maxGr = 500000000) {
    if (typeof raw === 'number') {
      if (!Number.isFinite(raw) || raw < 0) return 0;
      return Math.min(maxGr, Math.round(raw * 100));
    }
    const cleaned = String(raw ?? '').replace(/[złPLN\s\u00a0]/gi, '').trim();
    if (!cleaned) return 0;
    const lastDot = cleaned.lastIndexOf('.');
    const lastComma = cleaned.lastIndexOf(',');
    let normalized = cleaned;
    if (lastComma > lastDot) {
      normalized = cleaned.replaceAll('.', '').replace(',', '.');
    } else if (lastDot > lastComma) {
      normalized = cleaned.replaceAll(',', '');
    } else {
      normalized = cleaned.replace(',', '.');
    }
    const val = Number.parseFloat(normalized);
    if (!Number.isFinite(val) || val < 0) return 0;
    return Math.min(maxGr, Math.round(val * 100));
  }

  function groszeToEngineMoney(grosze) {
    const safe = Math.max(0, Math.round(Number.isFinite(grosze) ? grosze : 0));
    const whole = Math.floor(safe / 100);
    const frac = String(safe % 100).padStart(2, '0');
    return `${whole},${frac}`;
  }

  function formatPln(grosze, lang = 'pl', decimals = 2) {
    const num = Math.round(grosze) / 100;
    const locale = lang === 'pl' ? 'pl-PL' : 'en-IE';
    try {
      const formatted = new Intl.NumberFormat(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      }).format(num);
      return `${formatted} zł`;
    } catch {
      return `${num.toFixed(decimals)} zł`;
    }
  }

  function formatInputPln(grosze) {
    if (!Number.isFinite(grosze) || grosze <= 0) return '0';
    if (grosze % 100 === 0) return String(Math.round(grosze / 100));
    return (grosze / 100).toFixed(2).replace('.', ',');
  }

  function clampInt(val, min, max, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, Math.round(n)));
  }

  function normalizeState(raw = {}) {
    const year = raw.taxYear === 2025 || raw.taxYear === '2025' ? 2025 : 2026;
    const compareMode = raw.compareMode === 'employerCost' ? 'employerCost' : 'sameAmount';
    const monthlyGrossGr = parsePlnGrosze(raw.monthlyGrossGr !== undefined ? raw.monthlyGrossGr / 100 : 15000);
    const b2bCostsGr = parsePlnGrosze(raw.b2bCostsGr !== undefined ? raw.b2bCostsGr / 100 : 0, 200000000);
    const uopKup = raw.uopKup === 300 || raw.uopKup === '300' ? 300 : 250;
    const b2bForm = ['ryczalt', 'liniowy', 'skala'].includes(raw.b2bForm) ? raw.b2bForm : 'ryczalt';
    const ryczaltRate = RYCZALT_RATES.includes(Number(raw.ryczaltRate)) ? Number(raw.ryczaltRate) : 12;
    const b2bZusTier = ['ulga', 'preferencyjny', 'duzy'].includes(raw.b2bZusTier) ? raw.b2bZusTier : 'duzy';
    const b2bChorobowe = raw.b2bChorobowe !== false;
    const uopPpk = raw.uopPpk === true;
    const uopPit0 = raw.uopPit0 === true;
    const uopKup50Pct = clampInt(raw.uopKup50Pct, 0, 80, 0);
    const b2bVacationDays = clampInt(raw.b2bVacationDays, 0, 40, 0);

    return {
      taxYear: year,
      compareMode,
      monthlyGrossGr,
      b2bCostsGr,
      uopKup,
      b2bForm,
      ryczaltRate,
      b2bZusTier,
      b2bChorobowe,
      uopPpk,
      uopPit0,
      uopKup50Pct,
      b2bVacationDays
    };
  }

  /**
   * Lossless idempotent migration from legacy schemaVersion 1 (or untagged) state.
   * Preserves the exact pl-uop-vs-b2b.state.v1 storage key for safe rollback.
   */
  function migrateState(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const normalized = normalizeState(raw);
    return {
      schemaVersion: SCHEMA_VERSION,
      ...normalized
    };
  }

  function toEngineInput(state, overrideGrossGr = null, overrideMode = null, overrideForm = null, overrideRate = null) {
    return {
      monthlyGross: groszeToEngineMoney(overrideGrossGr !== null ? overrideGrossGr : state.monthlyGrossGr),
      b2bCosts: groszeToEngineMoney(state.b2bCostsGr),
      compareMode: overrideMode || state.compareMode,
      uopKup: String(state.uopKup),
      b2bForm: overrideForm || state.b2bForm,
      ryczaltRate: String(overrideRate !== null ? overrideRate : state.ryczaltRate),
      b2bZusTier: state.b2bZusTier,
      b2bChorobowe: Boolean(state.b2bChorobowe),
      uopPpk: Boolean(state.uopPpk),
      uopPit0: Boolean(state.uopPit0),
      uopKup50Pct: String(state.uopKup50Pct),
      b2bVacationDays: String(state.b2bVacationDays)
    };
  }

  function evalDateForYear(year) {
    return year === 2025 ? '2025-06-01' : '2026-06-01';
  }

  function mapUop(o, state) {
    const capMonth = Number(o.uopZusCapMonth);
    return {
      annualGross: Number(o.uopAnnualGross),
      annualEmpZus: Number(o.uopAnnualEmpZus),
      annualErZus: Number(o.uopAnnualErZus),
      annualHealth: Number(o.uopAnnualHealth),
      annualPit: Number(o.uopAnnualPit),
      annualPpkEmp: Number(o.uopAnnualPpkEmp),
      annualPpkEr: Number(o.uopAnnualPpkEr),
      annualNet: Number(o.uopAnnualNet),
      annualEmployerCost: Number(o.uopAnnualEmployerCost),
      annualTaxBase: Number(o.uopAnnualTaxBase),
      monthlyGross: Math.max(0, state.monthlyGrossGr),
      monthlyEmpZus: Number(o.uopMonthlyEmpZus),
      monthlyErZus: Number(o.uopMonthlyErZus),
      monthlyHealth: Number(o.uopMonthlyHealth),
      monthlyPit: Number(o.uopMonthlyPit),
      monthlyPpkEmp: Number(o.uopMonthlyPpkEmp),
      monthlyNet: Number(o.uopMonthlyNet),
      monthlyEmployerCost: Number(o.uopMonthlyEmployerCost),
      effectiveBurdenPct: Number(o.uopBurdenPctX10) / 10,
      effectiveNetOfGrossPct: Number(o.uopNetGrossX10) / 10,
      zusCapMonth: capMonth > 0 ? capMonth : null,
      pit32Crossed: Boolean(o.uopPit32Crossed)
    };
  }

  function mapB2bSelected(o, form, ryczaltRate) {
    const tier = String(o.b2bHealthTier);
    return {
      form,
      ryczaltRate,
      annualRevenue: Number(o.b2bAnnualRevenue),
      nominalAnnualRevenue: Number(o.b2bNominalAnnualRev),
      annualCosts: Number(o.b2bAnnualCosts),
      annualZusSpoleczne: Number(o.b2bAnnualZusSpoleczne),
      annualFp: Number(o.b2bAnnualFp),
      annualZusTotal: Number(o.b2bAnnualZusTotal),
      annualHealth: Number(o.b2bAnnualHealth),
      annualPit: Number(o.b2bAnnualPit),
      annualNet: Number(o.b2bAnnualNet),
      monthlyRevenue: Number(o.b2bMonthlyRevenue),
      monthlyCosts: Number(o.b2bMonthlyCosts),
      monthlyZusTotal: Number(o.b2bMonthlyZusTotal),
      monthlyHealth: Number(o.b2bMonthlyHealth),
      monthlyPit: Number(o.b2bMonthlyPit),
      monthlyNet: Number(o.b2bMonthlyNet),
      effectiveBurdenPct: Number(o.b2bBurdenPctX10) / 10,
      healthTier: tier === 'none' ? null : tier,
      pit32Crossed: Boolean(o.b2bPit32Crossed)
    };
  }

  function mapB2bMatrixItem(o, form, ryczaltRate, health, pit, net, monthlyNet, burdenX10, tier, pit32) {
    return {
      form,
      ryczaltRate,
      annualRevenue: Number(o.b2bAnnualRevenue),
      nominalAnnualRevenue: Number(o.b2bNominalAnnualRev),
      annualCosts: Number(o.b2bAnnualCosts),
      annualZusSpoleczne: Number(o.b2bAnnualZusSpoleczne),
      annualFp: Number(o.b2bAnnualFp),
      annualZusTotal: Number(o.b2bAnnualZusTotal),
      annualHealth: Number(health),
      annualPit: Number(pit),
      annualNet: Number(net),
      monthlyRevenue: Number(o.b2bMonthlyRevenue),
      monthlyCosts: Number(o.b2bMonthlyCosts),
      monthlyZusTotal: Number(o.b2bMonthlyZusTotal),
      monthlyHealth: Math.round(Number(health) / 12),
      monthlyPit: Math.round(Number(pit) / 12),
      monthlyNet: Number(monthlyNet),
      effectiveBurdenPct: Number(burdenX10) / 10,
      healthTier: tier,
      pit32Crossed: Boolean(pit32)
    };
  }

  function runEngine(input, evalDate) {
    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res.actionsAllowed || !res.snapshot) {
      throw new Error(`Calculation rejected (${res.errorField}: ${res.reason})`);
    }
    return res.snapshot;
  }

  function computeUop(rawState, params) {
    const state = normalizeState(rawState);
    const year = params && params.year === 2025 ? 2025 : state.taxYear;
    const snap = runEngine(toEngineInput(state), evalDateForYear(year));
    return mapUop(snap.outputs, state);
  }

  function computeB2bForForm(form, ryczaltRate, monthlyInvoiceGr, rawState, params) {
    const state = normalizeState(rawState);
    const year = params && params.year === 2025 ? 2025 : state.taxYear;
    const effForm = ['ryczalt', 'liniowy', 'skala'].includes(form) ? form : state.b2bForm;
    const effRate = RYCZALT_RATES.includes(Number(ryczaltRate)) ? Number(ryczaltRate) : state.ryczaltRate;
    const snap = runEngine(
      toEngineInput(state, monthlyInvoiceGr, 'sameAmount', effForm, effRate),
      evalDateForYear(year)
    );
    return mapB2bSelected(snap.outputs, effForm, effRate);
  }

  function computeComparison(rawState) {
    const state = normalizeState(rawState);
    const params = YEAR_PARAMS[state.taxYear];
    const snap = runEngine(toEngineInput(state), evalDateForYear(state.taxYear));
    const o = snap.outputs;
    const uop = mapUop(o, state);
    const b2b = mapB2bSelected(o, state.b2bForm, state.ryczaltRate);
    const matrix = [
      {
        id: 'ryczalt',
        labelKey: 'formRyczaltShort',
        rate: state.ryczaltRate,
        result: mapB2bMatrixItem(o, 'ryczalt', state.ryczaltRate, o.rycAnnualHealth, o.rycAnnualPit, o.rycAnnualNet, o.rycMonthlyNet, o.rycBurdenPctX10, String(o.rycHealthTier), false)
      },
      {
        id: 'liniowy',
        labelKey: 'formLiniowyShort',
        rate: 19,
        result: mapB2bMatrixItem(o, 'liniowy', 19, o.linAnnualHealth, o.linAnnualPit, o.linAnnualNet, o.linMonthlyNet, o.linBurdenPctX10, null, false)
      },
      {
        id: 'skala',
        labelKey: 'formSkalaShort',
        rate: null,
        result: mapB2bMatrixItem(o, 'skala', 12, o.skaAnnualHealth, o.skaAnnualPit, o.skaAnnualNet, o.skaMonthlyNet, o.skaBurdenPctX10, null, o.skaPit32Crossed)
      }
    ];

    return {
      state,
      params,
      uop,
      b2b,
      matrix,
      b2bCompare: o.b2bCompare,
      ruleSetId: snap.ruleSetId,
      engineVersion: snap.engineVersion,
      annualDiffGr: Number(o.annualDiffGr),
      monthlyDiffGr: Number(o.monthlyDiffGr),
      winner: String(o.winner)
    };
  }

  /**
   * Encodes explicitly allowlisted anonymous scenario parameters into the URL #fragment.
   * Zero PII and never sent to any server (matches descriptor.privacy.share = "allowlist").
   */
  function encodeShareHash(state) {
    const s = normalizeState(state);
    const p = new URLSearchParams();
    p.set('y', String(s.taxYear));
    p.set('m', s.compareMode === 'employerCost' ? 'ec' : 'eq');
    p.set('g', String(Math.round(s.monthlyGrossGr / 100)));
    p.set('f', s.b2bForm);
    p.set('rr', String(s.ryczaltRate));
    p.set('z', s.b2bZusTier);
    if (s.b2bCostsGr > 0) p.set('c', String(Math.round(s.b2bCostsGr / 100)));
    if (s.uopKup === 300) p.set('k', '300');
    if (!s.b2bChorobowe) p.set('ch', '0');
    if (s.uopPpk) p.set('ppk', '1');
    if (s.uopPit0) p.set('p0', '1');
    if (s.uopKup50Pct > 0) p.set('k50', String(s.uopKup50Pct));
    if (s.b2bVacationDays > 0) p.set('vac', String(s.b2bVacationDays));
    return '#' + p.toString();
  }

  function decodeShareHash(hashStr) {
    const raw = String(hashStr ?? '').replace(/^#/, '');
    if (!raw || !raw.includes('=')) return null;
    const p = new URLSearchParams(raw);
    if (!p.has('g') && !p.has('f')) return null;
    return normalizeState({
      taxYear: p.get('y') === '2025' ? 2025 : 2026,
      compareMode: p.get('m') === 'ec' ? 'employerCost' : 'sameAmount',
      monthlyGrossGr: Math.max(0, Number(p.get('g') || 15000)) * 100,
      b2bCostsGr: Math.max(0, Number(p.get('c') || 0)) * 100,
      uopKup: p.get('k') === '300' ? 300 : 250,
      b2bForm: p.get('f') || 'ryczalt',
      ryczaltRate: Number(p.get('rr') || 12),
      b2bZusTier: p.get('z') || 'duzy',
      b2bChorobowe: p.get('ch') !== '0',
      uopPpk: p.get('ppk') === '1',
      uopPit0: p.get('p0') === '1',
      uopKup50Pct: Number(p.get('k50') || 0),
      b2bVacationDays: Number(p.get('vac') || 0)
    });
  }

  return Object.freeze({
    ENGINE_VERSION: CK.ENGINE_VERSION,
    STORAGE_KEY,
    SCHEMA_VERSION,
    LAW_META,
    YEAR_PARAMS,
    PIT_CONSTANTS,
    RYCZALT_RATES,
    isLawReviewDue,
    parsePlnGrosze,
    formatPln,
    formatInputPln,
    normalizeState,
    migrateState,
    evaluateRaw: (inputs, options) => engine.evaluate(inputs, options),
    computeUop,
    computeB2bForForm,
    computeComparison,
    encodeShareHash,
    decodeShareHash
  });
});
