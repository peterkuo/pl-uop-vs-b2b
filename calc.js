'use strict';

(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.PlTaxCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, () => {
  /**
   * Standard machine-readable regulatory metadata (R130).
   */
  const LAW_META = Object.freeze({
    region: 'PL',
    taxYear: '2025-2026',
    effectiveFrom: '2026-01-01',
    reviewDue: '2027-01-01',
    authority: 'Ministerstwo Finansów, ZUS, GUS (Polska)',
    officialUrl: 'https://www.podatki.gov.pl/'
  });

  // All monetary amounts are stored in integer grosze (1 PLN = 100 gr).
  const YEAR_PARAMS = Object.freeze({
    2026: Object.freeze({
      year: 2026,
      minWageGr: 480600,
      zus30LimitGr: 28260000,
      avgWageQ4Gr: 922864,
      duzyZusBaseGr: 565200,
      prefZusBaseGr: 144180,
      minHealthGr: 43254,
      liniowyHealthDeductCapGr: 1410000,
      ryczaltHealthMonthlyGr: Object.freeze({
        upTo60k: 49835,
        to300k: 83058,
        over300k: 149504
      }),
      duzyZusMonthlyGr: Object.freeze({
        emerytalna: 110327,
        rentowa: 45216,
        wypadkowa: 9439,
        chorobowa: 13847,
        fp: 13847
      }),
      prefZusMonthlyGr: Object.freeze({
        emerytalna: 28144,
        rentowa: 11534,
        wypadkowa: 2408,
        chorobowa: 3532,
        fp: 0
      })
    }),
    2025: Object.freeze({
      year: 2025,
      minWageGr: 466600,
      zus30LimitGr: 26019000,
      avgWageQ4Gr: 854918,
      duzyZusBaseGr: 520380,
      prefZusBaseGr: 139980,
      minHealthGr: 31496,
      liniowyHealthDeductCapGr: 1290000,
      ryczaltHealthMonthlyGr: Object.freeze({
        upTo60k: 46166,
        to300k: 76943,
        over300k: 138497
      }),
      duzyZusMonthlyGr: Object.freeze({
        emerytalna: 101578,
        rentowa: 41630,
        wypadkowa: 8690,
        chorobowa: 12749,
        fp: 12749
      }),
      prefZusMonthlyGr: Object.freeze({
        emerytalna: 27324,
        rentowa: 11198,
        wypadkowa: 2338,
        chorobowa: 3430,
        fp: 0
      })
    })
  });

  const PIT_CONSTANTS = Object.freeze({
    skalaThresholdGr: 12000000,       // 120,000.00 PLN
    skalaReducingAnnualGr: 360000,    // 3,600.00 PLN (12% of 30,000 PLN tax-free allowance)
    pit0LimitAnnualGr: 8552800,       // 85,528.00 PLN (Ulga dla młodych <26)
    kup50LimitAnnualGr: 12000000,     // 120,000.00 PLN annual cap for 50% KUP
    solidarityThresholdGr: 100000000, // 1,000,000.00 PLN (4% Danina solidarnościowa)
    ryczaltTier1Gr: 6000000,          // 60,000.00 PLN
    ryczaltTier2Gr: 30000000,         // 300,000.00 PLN
    workingDaysPerYear: 252
  });

  const RYCZALT_RATES = Object.freeze([8.5, 12, 14, 15, 17]);

  function parseIsoDateUtc(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso ?? '').trim());
    if (!m) return NaN;
    return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  /**
   * Checks whether current UTC date has passed LAW_META.reviewDue (R130).
   */
  function isLawReviewDue(nowMs = Date.now()) {
    const dueUtc = parseIsoDateUtc(LAW_META.reviewDue);
    if (!Number.isFinite(dueUtc)) return false;
    const d = new Date(nowMs);
    const todayUtc = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
    return todayUtc > dueUtc;
  }

  /**
   * Parses a user-entered PLN amount into non-negative integer grosze.
   */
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

  function roundPlnGrosze(grosze) {
    return Math.round(Math.max(0, grosze) / 100) * 100;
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
    const uopKup = raw.uopKup === 300 ? 300 : 250;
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

  function computeSkalaAnnualPit(taxBaseGr) {
    const roundedBaseGr = roundPlnGrosze(taxBaseGr);
    let pitGr = 0;
    if (roundedBaseGr <= PIT_CONSTANTS.skalaThresholdGr) {
      pitGr = Math.max(0, Math.round(roundedBaseGr * 12 / 100) - PIT_CONSTANTS.skalaReducingAnnualGr);
    } else {
      const firstBracket = Math.round(PIT_CONSTANTS.skalaThresholdGr * 12 / 100) - PIT_CONSTANTS.skalaReducingAnnualGr;
      const excess = roundedBaseGr - PIT_CONSTANTS.skalaThresholdGr;
      pitGr = firstBracket + Math.round(excess * 32 / 100);
    }
    if (roundedBaseGr > PIT_CONSTANTS.solidarityThresholdGr) {
      pitGr += Math.round((roundedBaseGr - PIT_CONSTANTS.solidarityThresholdGr) * 4 / 100);
    }
    return roundPlnGrosze(pitGr);
  }

  /**
   * Computes exact 12-month UoP breakdown in integer grosze.
   * Invariant: annualNet + annualEmpZus + annualHealth + annualPit + annualPpkEmp === annualGross.
   */
  function computeUop(state, params) {
    const mGross = Math.max(0, state.monthlyGrossGr);
    let cumGrossForCap = 0;
    let cumPit0Used = 0;
    let cumKup50Used = 0;

    let annualGross = 0;
    let annualEmpZus = 0;
    let annualErZus = 0;
    let annualHealth = 0;
    let annualPpkEmp = 0;
    let annualPpkEr = 0;
    let annualTaxBase = 0;
    let zusCapMonth = null;

    for (let m = 1; m <= 12; m++) {
      const remainingCap = Math.max(0, params.zus30LimitGr - cumGrossForCap);
      const capBase = Math.min(mGross, remainingCap);
      if (zusCapMonth === null && cumGrossForCap + mGross > params.zus30LimitGr) {
        zusCapMonth = m;
      }
      cumGrossForCap += mGross;

      const empEmeryt = Math.round(capBase * 976 / 10000);
      const empRent = Math.round(capBase * 150 / 10000);
      const empChor = Math.round(mGross * 245 / 10000);
      const empZus = empEmeryt + empRent + empChor;

      const erEmeryt = Math.round(capBase * 976 / 10000);
      const erRent = Math.round(capBase * 650 / 10000);
      const erWyp = Math.round(mGross * 167 / 10000);
      const erFp = Math.round(mGross * 245 / 10000);
      const erFgsp = Math.round(mGross * 10 / 10000);
      const erZus = erEmeryt + erRent + erWyp + erFp + erFgsp;

      const ppkEmp = state.uopPpk ? Math.round(mGross * 200 / 10000) : 0;
      const ppkEr = state.uopPpk ? Math.round(mGross * 150 / 10000) : 0;

      const healthBase = Math.max(0, mGross - empZus);
      const health = Math.round(healthBase * 900 / 10000);

      const pit0Rem = state.uopPit0 ? Math.max(0, PIT_CONSTANTS.pit0LimitAnnualGr - cumPit0Used) : 0;
      const exemptGross = Math.min(mGross, pit0Rem);
      cumPit0Used += exemptGross;

      const nonExemptGross = mGross - exemptGross;
      const taxableGross = nonExemptGross + ppkEr;
      const deductibleZus = mGross > 0 ? Math.round(empZus * nonExemptGross / mGross) : 0;
      const baseAfterZus = Math.max(0, taxableGross - deductibleZus);

      let kup = 0;
      if (nonExemptGross > 0) {
        if (state.uopKup50Pct > 0) {
          const creativeBase = Math.round(baseAfterZus * state.uopKup50Pct / 100);
          const rawKup50 = Math.round(creativeBase * 50 / 100);
          const kup50 = Math.min(rawKup50, Math.max(0, PIT_CONSTANTS.kup50LimitAnnualGr - cumKup50Used));
          cumKup50Used += kup50;
          const stdKup = state.uopKup === 300 ? 30000 : 25000;
          kup = Math.min(baseAfterZus, kup50 + stdKup);
        } else {
          kup = Math.min(baseAfterZus, state.uopKup === 300 ? 30000 : 25000);
        }
      }

      const mTaxBase = Math.max(0, baseAfterZus - kup);
      annualGross += mGross;
      annualEmpZus += empZus;
      annualErZus += erZus;
      annualHealth += health;
      annualPpkEmp += ppkEmp;
      annualPpkEr += ppkEr;
      annualTaxBase += mTaxBase;
    }

    const annualPit = computeSkalaAnnualPit(annualTaxBase);
    const annualNet = annualGross - annualEmpZus - annualHealth - annualPit - annualPpkEmp;
    const annualEmployerCost = annualGross + annualErZus + annualPpkEr;
    const pit32Crossed = roundPlnGrosze(annualTaxBase) > PIT_CONSTANTS.skalaThresholdGr;

    return {
      annualGross,
      annualEmpZus,
      annualErZus,
      annualHealth,
      annualPit,
      annualPpkEmp,
      annualPpkEr,
      annualNet,
      annualEmployerCost,
      annualTaxBase,
      monthlyGross: Math.round(annualGross / 12),
      monthlyEmpZus: Math.round(annualEmpZus / 12),
      monthlyErZus: Math.round(annualErZus / 12),
      monthlyHealth: Math.round(annualHealth / 12),
      monthlyPit: Math.round(annualPit / 12),
      monthlyPpkEmp: Math.round(annualPpkEmp / 12),
      monthlyNet: Math.round(annualNet / 12),
      monthlyEmployerCost: Math.round(annualEmployerCost / 12),
      effectiveBurdenPct: annualEmployerCost > 0
        ? Math.round((annualEmployerCost - annualNet) * 1000 / annualEmployerCost) / 10
        : 0,
      effectiveNetOfGrossPct: annualGross > 0
        ? Math.round(annualNet * 1000 / annualGross) / 10
        : 0,
      zusCapMonth,
      pit32Crossed
    };
  }

  function getB2bMonthlyZus(tier, chorobowe, params) {
    if (tier === 'ulga') {
      return { spoleczne: 0, fp: 0, total: 0 };
    }
    const table = tier === 'preferencyjny' ? params.prefZusMonthlyGr : params.duzyZusMonthlyGr;
    const spoleczne = table.emerytalna + table.rentowa + table.wypadkowa + (chorobowe ? table.chorobowa : 0);
    const fp = table.fp;
    return { spoleczne, fp, total: spoleczne + fp };
  }

  /**
   * Computes exact 12-month B2B breakdown for a given tax form in integer grosze.
   * Invariant: annualNet + annualCosts + annualZusTotal + annualHealth + annualPit === annualRevenue.
   */
  function computeB2bForForm(form, ryczaltRate, monthlyInvoiceGr, state, params) {
    const nominalAnnualRevenue = Math.max(0, monthlyInvoiceGr) * 12;
    const workFactorNumerator = PIT_CONSTANTS.workingDaysPerYear - state.b2bVacationDays;
    const annualRevenue = state.b2bVacationDays > 0
      ? Math.round(nominalAnnualRevenue * workFactorNumerator / PIT_CONSTANTS.workingDaysPerYear)
      : nominalAnnualRevenue;
    const annualCosts = Math.min(annualRevenue, Math.max(0, state.b2bCostsGr) * 12);

    const zusMo = getB2bMonthlyZus(state.b2bZusTier, state.b2bChorobowe, params);
    const annualZusSpoleczne = zusMo.spoleczne * 12;
    const annualFp = zusMo.fp * 12;
    const annualZusTotal = annualZusSpoleczne + annualFp;

    let annualHealth = 0;
    let annualPit = 0;
    let healthTier = null;
    let pit32Crossed = false;

    if (form === 'ryczalt') {
      const revenueAfterZus = Math.max(0, annualRevenue - annualZusSpoleczne);
      let monthlyHealth = params.ryczaltHealthMonthlyGr.upTo60k;
      healthTier = 'tier1';
      if (revenueAfterZus > PIT_CONSTANTS.ryczaltTier2Gr) {
        monthlyHealth = params.ryczaltHealthMonthlyGr.over300k;
        healthTier = 'tier3';
      } else if (revenueAfterZus > PIT_CONSTANTS.ryczaltTier1Gr) {
        monthlyHealth = params.ryczaltHealthMonthlyGr.to300k;
        healthTier = 'tier2';
      }
      annualHealth = monthlyHealth * 12;
      const healthDeduct = Math.round(annualHealth / 2);
      const taxBaseGr = roundPlnGrosze(Math.max(0, annualRevenue - annualZusSpoleczne - healthDeduct));
      const rateBps = Math.round(ryczaltRate * 100);
      annualPit = roundPlnGrosze(Math.round(taxBaseGr * rateBps / 10000));
    } else if (form === 'liniowy') {
      const incomeBeforeHealth = Math.max(0, annualRevenue - annualCosts - annualZusTotal);
      annualHealth = Math.max(params.minHealthGr * 12, Math.round(incomeBeforeHealth * 490 / 10000));
      const healthDeduct = Math.min(annualHealth, params.liniowyHealthDeductCapGr);
      const taxBaseGr = roundPlnGrosze(Math.max(0, incomeBeforeHealth - healthDeduct));
      let rawPit = Math.round(taxBaseGr * 1900 / 10000);
      if (taxBaseGr > PIT_CONSTANTS.solidarityThresholdGr) {
        rawPit += Math.round((taxBaseGr - PIT_CONSTANTS.solidarityThresholdGr) * 4 / 100);
      }
      annualPit = roundPlnGrosze(rawPit);
    } else {
      const incomeBeforeHealth = Math.max(0, annualRevenue - annualCosts - annualZusTotal);
      annualHealth = Math.max(params.minHealthGr * 12, Math.round(incomeBeforeHealth * 900 / 10000));
      const taxBaseGr = roundPlnGrosze(incomeBeforeHealth);
      annualPit = computeSkalaAnnualPit(taxBaseGr);
      pit32Crossed = taxBaseGr > PIT_CONSTANTS.skalaThresholdGr;
    }

    const annualNet = annualRevenue - annualCosts - annualZusTotal - annualHealth - annualPit;
    const totalTaxesAndZus = annualZusTotal + annualHealth + annualPit;

    return {
      form,
      ryczaltRate,
      annualRevenue,
      nominalAnnualRevenue,
      annualCosts,
      annualZusSpoleczne,
      annualFp,
      annualZusTotal,
      annualHealth,
      annualPit,
      annualNet,
      monthlyRevenue: Math.round(annualRevenue / 12),
      monthlyCosts: Math.round(annualCosts / 12),
      monthlyZusTotal: Math.round(annualZusTotal / 12),
      monthlyHealth: Math.round(annualHealth / 12),
      monthlyPit: Math.round(annualPit / 12),
      monthlyNet: Math.round(annualNet / 12),
      effectiveBurdenPct: annualRevenue > 0
        ? Math.round(totalTaxesAndZus * 1000 / annualRevenue) / 10
        : 0,
      healthTier,
      pit32Crossed
    };
  }

  /**
   * Computes full comparison between UoP and selected B2B regime + 3-regime matrix.
   */
  function computeComparison(rawState) {
    const state = normalizeState(rawState);
    const params = YEAR_PARAMS[state.taxYear];
    const uop = computeUop(state, params);
    const b2bMonthlyInvoiceGr = state.compareMode === 'employerCost'
      ? uop.monthlyEmployerCost
      : state.monthlyGrossGr;

    const b2b = computeB2bForForm(state.b2bForm, state.ryczaltRate, b2bMonthlyInvoiceGr, state, params);
    const matrix = [
      { id: 'ryczalt', labelKey: 'formRyczaltShort', rate: state.ryczaltRate, result: computeB2bForForm('ryczalt', state.ryczaltRate, b2bMonthlyInvoiceGr, state, params) },
      { id: 'liniowy', labelKey: 'formLiniowyShort', rate: 19, result: computeB2bForForm('liniowy', 19, b2bMonthlyInvoiceGr, state, params) },
      { id: 'skala', labelKey: 'formSkalaShort', rate: null, result: computeB2bForForm('skala', 12, b2bMonthlyInvoiceGr, state, params) }
    ];

    const annualDiffGr = b2b.annualNet - uop.annualNet;
    const monthlyDiffGr = b2b.monthlyNet - uop.monthlyNet;
    const winner = annualDiffGr > 0 ? 'b2b' : annualDiffGr < 0 ? 'uop' : 'tie';

    return {
      state,
      params,
      uop,
      b2b,
      matrix,
      annualDiffGr,
      monthlyDiffGr,
      winner
    };
  }

  /**
   * Encodes comparison parameters into a compact URL hash fragment (privacy-safe, zero PII).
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

  return {
    LAW_META,
    YEAR_PARAMS,
    PIT_CONSTANTS,
    RYCZALT_RATES,
    isLawReviewDue,
    parsePlnGrosze,
    formatPln,
    formatInputPln,
    normalizeState,
    computeUop,
    computeB2bForForm,
    computeComparison,
    encodeShareHash,
    decodeShareHash
  };
});
