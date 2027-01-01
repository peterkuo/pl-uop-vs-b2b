'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "pl-uop-vs-b2b",
  "revision": "2.0.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "E"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "PL",
    "jurisdiction": "PL-National",
    "taxYear": "2025-2026",
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-01",
    "authority": "Ministerstwo Finansów, ZUS, GUS (Polska)",
    "officialUrl": "https://www.podatki.gov.pl/",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Warsaw",
    "sources": [
      "https://www.podatki.gov.pl/pit/",
      "https://www.zus.pl/baza-wiedzy/skladki-wskazniki-odsetki/skladki/wysokosc-skladek-na-ubezpieczenia-spoleczne"
    ],
    "exclusions": [
      "Excludes Mały ZUS Plus eligibility wizard, joint spouse PIT filing, and child tax credits"
    ],
    "assumptions": [
      "Constant monthly gross/invoice simulated across 12 months in integer grosze (0.01 PLN)",
      "PIT/ryczałt rounded to full PLN 1; ZUS and health rounded to PLN 0.01"
    ]
  },
  "ruleSets": [
    {
      "id": "pl-2025",
      "from": "2025-01-01",
      "toExclusive": "2026-01-01",
      "paramsRef": "pl2025"
    },
    {
      "id": "pl-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "pl2026"
    }
  ],
  "format": {
    "currency": "PLN",
    "moneyDigits": 2,
    "decimal": ",",
    "group": ".",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "monthlyGross",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "15000,00",
      "allowSpaceGrouping": true,
      "privacy": "public",
      "required": true
    },
    {
      "id": "b2bCosts",
      "type": "money",
      "min": "0",
      "max": "200000000",
      "default": "0,00",
      "allowSpaceGrouping": true,
      "privacy": "public",
      "required": true
    },
    {
      "id": "compareMode",
      "type": "enum",
      "options": [
        "sameAmount",
        "employerCost"
      ],
      "default": "sameAmount",
      "privacy": "public",
      "required": true
    },
    {
      "id": "uopKup",
      "type": "enum",
      "options": [
        "250",
        "300"
      ],
      "default": "250",
      "privacy": "public",
      "required": true
    },
    {
      "id": "b2bForm",
      "type": "enum",
      "options": [
        "ryczalt",
        "liniowy",
        "skala"
      ],
      "default": "ryczalt",
      "privacy": "public",
      "required": true
    },
    {
      "id": "ryczaltRate",
      "type": "enum",
      "options": [
        "8.5",
        "12",
        "14",
        "15",
        "17"
      ],
      "default": "12",
      "privacy": "public",
      "required": true
    },
    {
      "id": "b2bZusTier",
      "type": "enum",
      "options": [
        "ulga",
        "preferencyjny",
        "duzy"
      ],
      "default": "duzy",
      "privacy": "public",
      "required": true
    },
    {
      "id": "b2bChorobowe",
      "type": "boolean",
      "default": true,
      "privacy": "public",
      "required": true
    },
    {
      "id": "uopPpk",
      "type": "boolean",
      "default": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "uopPit0",
      "type": "boolean",
      "default": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "uopKup50Pct",
      "type": "integer",
      "min": "0",
      "max": "80",
      "default": "0",
      "privacy": "public",
      "required": true
    },
    {
      "id": "b2bVacationDays",
      "type": "integer",
      "min": "0",
      "max": "40",
      "default": "0",
      "privacy": "public",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "sample-15k-ryczalt-12",
      "kind": "synthetic",
      "values": {
        "monthlyGross": "15000,00",
        "b2bCosts": "0,00",
        "compareMode": "sameAmount",
        "uopKup": "250",
        "b2bForm": "ryczalt",
        "ryczaltRate": "12",
        "b2bZusTier": "duzy",
        "b2bChorobowe": true,
        "uopPpk": false,
        "uopPit0": false,
        "uopKup50Pct": "0",
        "b2bVacationDays": "0"
      }
    }
  ],
  "params": {
    "pl2026": {
      "minWageGr": "480600",
      "zus30LimitGr": "28260000",
      "minHealthGr": "43254",
      "liniowyHealthDeductCapGr": "1410000",
      "skalaThresholdGr": "12000000",
      "skalaReducingAnnualGr": "360000",
      "pit0LimitAnnualGr": "8552800",
      "kup50LimitAnnualGr": "12000000",
      "solidarityThresholdGr": "100000000",
      "skalaBrackets": [
        {
          "upTo": "12000000",
          "rateNum": "1200"
        },
        {
          "upTo": null,
          "rateNum": "3200"
        }
      ],
      "ryczaltRatesBps": {
        "12": {
          "bps": "1200"
        },
        "14": {
          "bps": "1400"
        },
        "15": {
          "bps": "1500"
        },
        "17": {
          "bps": "1700"
        },
        "8.5": {
          "bps": "850"
        }
      },
      "ryczaltHealthTiers": [
        {
          "min": "0",
          "max": "6000000",
          "minInclusive": true,
          "maxInclusive": true,
          "monthlyGr": "49835",
          "tier": "tier1"
        },
        {
          "min": "6000000",
          "max": "30000000",
          "minInclusive": false,
          "maxInclusive": true,
          "monthlyGr": "83058",
          "tier": "tier2"
        },
        {
          "min": "30000000",
          "max": null,
          "minInclusive": false,
          "monthlyGr": "149504",
          "tier": "tier3"
        }
      ],
      "zusMonthly": {
        "ulga": {
          "baseSpoleczne": "0",
          "chorobowa": "0",
          "fp": "0"
        },
        "preferencyjny": {
          "baseSpoleczne": "42086",
          "chorobowa": "3532",
          "fp": "0"
        },
        "duzy": {
          "baseSpoleczne": "164982",
          "chorobowa": "13847",
          "fp": "13847"
        }
      }
    },
    "pl2025": {
      "minWageGr": "466600",
      "zus30LimitGr": "26019000",
      "minHealthGr": "31496",
      "liniowyHealthDeductCapGr": "1290000",
      "skalaThresholdGr": "12000000",
      "skalaReducingAnnualGr": "360000",
      "pit0LimitAnnualGr": "8552800",
      "kup50LimitAnnualGr": "12000000",
      "solidarityThresholdGr": "100000000",
      "skalaBrackets": [
        {
          "upTo": "12000000",
          "rateNum": "1200"
        },
        {
          "upTo": null,
          "rateNum": "3200"
        }
      ],
      "ryczaltRatesBps": {
        "12": {
          "bps": "1200"
        },
        "14": {
          "bps": "1400"
        },
        "15": {
          "bps": "1500"
        },
        "17": {
          "bps": "1700"
        },
        "8.5": {
          "bps": "850"
        }
      },
      "ryczaltHealthTiers": [
        {
          "min": "0",
          "max": "6000000",
          "minInclusive": true,
          "maxInclusive": true,
          "monthlyGr": "46166",
          "tier": "tier1"
        },
        {
          "min": "6000000",
          "max": "30000000",
          "minInclusive": false,
          "maxInclusive": true,
          "monthlyGr": "76943",
          "tier": "tier2"
        },
        {
          "min": "30000000",
          "max": null,
          "minInclusive": false,
          "monthlyGr": "138497",
          "tier": "tier3"
        }
      ],
      "zusMonthly": {
        "ulga": {
          "baseSpoleczne": "0",
          "chorobowa": "0",
          "fp": "0"
        },
        "preferencyjny": {
          "baseSpoleczne": "40860",
          "chorobowa": "3430",
          "fp": "0"
        },
        "duzy": {
          "baseSpoleczne": "151898",
          "chorobowa": "12749",
          "fp": "12749"
        }
      }
    }
  },
  "nodes": [
    {
      "id": "uopSafeGross",
      "op": "math.max",
      "args": [
        "$in.monthlyGross",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "uopAnnualGross",
      "op": "math.mul",
      "args": [
        "$in.monthlyGross",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "uopEmpChorMo",
      "op": "math.mulDivRound",
      "args": [
        "$in.monthlyGross",
        {
          "int": "245"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "uopErWypMo",
      "op": "math.mulDivRound",
      "args": [
        "$in.monthlyGross",
        {
          "int": "167"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "uopErFpMo",
      "op": "math.mulDivRound",
      "args": [
        "$in.monthlyGross",
        {
          "int": "245"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "uopErFgspMo",
      "op": "math.mulDivRound",
      "args": [
        "$in.monthlyGross",
        {
          "int": "10"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "uopPpkEmpRaw",
      "op": "math.mulDivRound",
      "args": [
        "$in.monthlyGross",
        {
          "int": "200"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "uopPpkEmpMo",
      "op": "logic.if",
      "args": [
        "$in.uopPpk",
        "$n.uopPpkEmpRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "uopAnnualPpkEmp",
      "op": "math.mul",
      "args": [
        "$n.uopPpkEmpMo",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "uopPpkErRaw",
      "op": "math.mulDivRound",
      "args": [
        "$in.monthlyGross",
        {
          "int": "150"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "uopPpkErMo",
      "op": "logic.if",
      "args": [
        "$in.uopPpk",
        "$n.uopPpkErRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "uopAnnualPpkEr",
      "op": "math.mul",
      "args": [
        "$n.uopPpkErMo",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "uopIsKup300",
      "op": "logic.eq",
      "args": [
        "$in.uopKup",
        {
          "literal": "300"
        }
      ]
    },
    {
      "id": "uopStdKup",
      "op": "logic.if",
      "args": [
        "$n.uopIsKup300",
        {
          "int": "30000"
        },
        {
          "int": "25000"
        }
      ]
    },
    {
      "id": "m1Cb",
      "op": "math.min",
      "args": [
        "$in.monthlyGross",
        "$p.zus30LimitGr"
      ]
    },
    {
      "id": "m1Em",
      "op": "math.mulDivRound",
      "args": [
        "$n.m1Cb",
        {
          "int": "976"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m1ERe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m1Cb",
        {
          "int": "150"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m1RRe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m1Cb",
        {
          "int": "650"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m1EZ",
      "op": "agg.sum",
      "args": [
        "$n.m1Em",
        "$n.m1ERe",
        "$n.uopEmpChorMo"
      ]
    },
    {
      "id": "m1HB",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m1EZ"
      ]
    },
    {
      "id": "m1H",
      "op": "math.mulDivRound",
      "args": [
        "$n.m1HB",
        {
          "int": "900"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m1ExC",
      "op": "math.min",
      "args": [
        "$in.monthlyGross",
        "$p.pit0LimitAnnualGr"
      ]
    },
    {
      "id": "m1Ex",
      "op": "logic.if",
      "args": [
        "$in.uopPit0",
        "$n.m1ExC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m1NE",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m1Ex"
      ]
    },
    {
      "id": "m1TG",
      "op": "math.add",
      "args": [
        "$n.m1NE",
        "$n.uopPpkErMo"
      ]
    },
    {
      "id": "m1DZ",
      "op": "math.mulDivRound",
      "args": [
        "$n.m1EZ",
        "$n.m1NE",
        "$n.uopSafeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m1BR",
      "op": "math.sub",
      "args": [
        "$n.m1TG",
        "$n.m1DZ"
      ]
    },
    {
      "id": "m1Baz",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m1BR"
      ]
    },
    {
      "id": "m1NP",
      "op": "logic.gt",
      "args": [
        "$n.m1NE",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m1CS",
      "op": "logic.if",
      "args": [
        "$n.m1NP",
        "$n.m1Baz",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m1Cr",
      "op": "math.mulDivRound",
      "args": [
        "$n.m1CS",
        "$in.uopKup50Pct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m1RK",
      "op": "math.mulDivRound",
      "args": [
        "$n.m1Cr",
        {
          "int": "50"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m2Prev",
      "op": "math.mul",
      "args": [
        "$in.monthlyGross",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "m2RemC",
      "op": "math.sub",
      "args": [
        "$p.zus30LimitGr",
        "$n.m2Prev"
      ]
    },
    {
      "id": "m2Cb",
      "op": "round.clamp",
      "args": [
        "$n.m2RemC"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m2Em",
      "op": "math.mulDivRound",
      "args": [
        "$n.m2Cb",
        {
          "int": "976"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m2ERe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m2Cb",
        {
          "int": "150"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m2RRe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m2Cb",
        {
          "int": "650"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m2EZ",
      "op": "agg.sum",
      "args": [
        "$n.m2Em",
        "$n.m2ERe",
        "$n.uopEmpChorMo"
      ]
    },
    {
      "id": "m2HB",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m2EZ"
      ]
    },
    {
      "id": "m2H",
      "op": "math.mulDivRound",
      "args": [
        "$n.m2HB",
        {
          "int": "900"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m2RemP",
      "op": "math.sub",
      "args": [
        "$p.pit0LimitAnnualGr",
        "$n.m2Prev"
      ]
    },
    {
      "id": "m2ExC",
      "op": "round.clamp",
      "args": [
        "$n.m2RemP"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m2Ex",
      "op": "logic.if",
      "args": [
        "$in.uopPit0",
        "$n.m2ExC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m2NE",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m2Ex"
      ]
    },
    {
      "id": "m2TG",
      "op": "math.add",
      "args": [
        "$n.m2NE",
        "$n.uopPpkErMo"
      ]
    },
    {
      "id": "m2DZ",
      "op": "math.mulDivRound",
      "args": [
        "$n.m2EZ",
        "$n.m2NE",
        "$n.uopSafeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m2BR",
      "op": "math.sub",
      "args": [
        "$n.m2TG",
        "$n.m2DZ"
      ]
    },
    {
      "id": "m2Baz",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m2BR"
      ]
    },
    {
      "id": "m2NP",
      "op": "logic.gt",
      "args": [
        "$n.m2NE",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m2CS",
      "op": "logic.if",
      "args": [
        "$n.m2NP",
        "$n.m2Baz",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m2Cr",
      "op": "math.mulDivRound",
      "args": [
        "$n.m2CS",
        "$in.uopKup50Pct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m2RK",
      "op": "math.mulDivRound",
      "args": [
        "$n.m2Cr",
        {
          "int": "50"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m3Prev",
      "op": "math.mul",
      "args": [
        "$in.monthlyGross",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "m3RemC",
      "op": "math.sub",
      "args": [
        "$p.zus30LimitGr",
        "$n.m3Prev"
      ]
    },
    {
      "id": "m3Cb",
      "op": "round.clamp",
      "args": [
        "$n.m3RemC"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m3Em",
      "op": "math.mulDivRound",
      "args": [
        "$n.m3Cb",
        {
          "int": "976"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m3ERe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m3Cb",
        {
          "int": "150"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m3RRe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m3Cb",
        {
          "int": "650"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m3EZ",
      "op": "agg.sum",
      "args": [
        "$n.m3Em",
        "$n.m3ERe",
        "$n.uopEmpChorMo"
      ]
    },
    {
      "id": "m3HB",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m3EZ"
      ]
    },
    {
      "id": "m3H",
      "op": "math.mulDivRound",
      "args": [
        "$n.m3HB",
        {
          "int": "900"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m3RemP",
      "op": "math.sub",
      "args": [
        "$p.pit0LimitAnnualGr",
        "$n.m3Prev"
      ]
    },
    {
      "id": "m3ExC",
      "op": "round.clamp",
      "args": [
        "$n.m3RemP"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m3Ex",
      "op": "logic.if",
      "args": [
        "$in.uopPit0",
        "$n.m3ExC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m3NE",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m3Ex"
      ]
    },
    {
      "id": "m3TG",
      "op": "math.add",
      "args": [
        "$n.m3NE",
        "$n.uopPpkErMo"
      ]
    },
    {
      "id": "m3DZ",
      "op": "math.mulDivRound",
      "args": [
        "$n.m3EZ",
        "$n.m3NE",
        "$n.uopSafeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m3BR",
      "op": "math.sub",
      "args": [
        "$n.m3TG",
        "$n.m3DZ"
      ]
    },
    {
      "id": "m3Baz",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m3BR"
      ]
    },
    {
      "id": "m3NP",
      "op": "logic.gt",
      "args": [
        "$n.m3NE",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m3CS",
      "op": "logic.if",
      "args": [
        "$n.m3NP",
        "$n.m3Baz",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m3Cr",
      "op": "math.mulDivRound",
      "args": [
        "$n.m3CS",
        "$in.uopKup50Pct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m3RK",
      "op": "math.mulDivRound",
      "args": [
        "$n.m3Cr",
        {
          "int": "50"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m4Prev",
      "op": "math.mul",
      "args": [
        "$in.monthlyGross",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "m4RemC",
      "op": "math.sub",
      "args": [
        "$p.zus30LimitGr",
        "$n.m4Prev"
      ]
    },
    {
      "id": "m4Cb",
      "op": "round.clamp",
      "args": [
        "$n.m4RemC"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m4Em",
      "op": "math.mulDivRound",
      "args": [
        "$n.m4Cb",
        {
          "int": "976"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m4ERe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m4Cb",
        {
          "int": "150"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m4RRe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m4Cb",
        {
          "int": "650"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m4EZ",
      "op": "agg.sum",
      "args": [
        "$n.m4Em",
        "$n.m4ERe",
        "$n.uopEmpChorMo"
      ]
    },
    {
      "id": "m4HB",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m4EZ"
      ]
    },
    {
      "id": "m4H",
      "op": "math.mulDivRound",
      "args": [
        "$n.m4HB",
        {
          "int": "900"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m4RemP",
      "op": "math.sub",
      "args": [
        "$p.pit0LimitAnnualGr",
        "$n.m4Prev"
      ]
    },
    {
      "id": "m4ExC",
      "op": "round.clamp",
      "args": [
        "$n.m4RemP"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m4Ex",
      "op": "logic.if",
      "args": [
        "$in.uopPit0",
        "$n.m4ExC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m4NE",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m4Ex"
      ]
    },
    {
      "id": "m4TG",
      "op": "math.add",
      "args": [
        "$n.m4NE",
        "$n.uopPpkErMo"
      ]
    },
    {
      "id": "m4DZ",
      "op": "math.mulDivRound",
      "args": [
        "$n.m4EZ",
        "$n.m4NE",
        "$n.uopSafeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m4BR",
      "op": "math.sub",
      "args": [
        "$n.m4TG",
        "$n.m4DZ"
      ]
    },
    {
      "id": "m4Baz",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m4BR"
      ]
    },
    {
      "id": "m4NP",
      "op": "logic.gt",
      "args": [
        "$n.m4NE",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m4CS",
      "op": "logic.if",
      "args": [
        "$n.m4NP",
        "$n.m4Baz",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m4Cr",
      "op": "math.mulDivRound",
      "args": [
        "$n.m4CS",
        "$in.uopKup50Pct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m4RK",
      "op": "math.mulDivRound",
      "args": [
        "$n.m4Cr",
        {
          "int": "50"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m5Prev",
      "op": "math.mul",
      "args": [
        "$in.monthlyGross",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "m5RemC",
      "op": "math.sub",
      "args": [
        "$p.zus30LimitGr",
        "$n.m5Prev"
      ]
    },
    {
      "id": "m5Cb",
      "op": "round.clamp",
      "args": [
        "$n.m5RemC"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m5Em",
      "op": "math.mulDivRound",
      "args": [
        "$n.m5Cb",
        {
          "int": "976"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m5ERe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m5Cb",
        {
          "int": "150"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m5RRe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m5Cb",
        {
          "int": "650"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m5EZ",
      "op": "agg.sum",
      "args": [
        "$n.m5Em",
        "$n.m5ERe",
        "$n.uopEmpChorMo"
      ]
    },
    {
      "id": "m5HB",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m5EZ"
      ]
    },
    {
      "id": "m5H",
      "op": "math.mulDivRound",
      "args": [
        "$n.m5HB",
        {
          "int": "900"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m5RemP",
      "op": "math.sub",
      "args": [
        "$p.pit0LimitAnnualGr",
        "$n.m5Prev"
      ]
    },
    {
      "id": "m5ExC",
      "op": "round.clamp",
      "args": [
        "$n.m5RemP"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m5Ex",
      "op": "logic.if",
      "args": [
        "$in.uopPit0",
        "$n.m5ExC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m5NE",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m5Ex"
      ]
    },
    {
      "id": "m5TG",
      "op": "math.add",
      "args": [
        "$n.m5NE",
        "$n.uopPpkErMo"
      ]
    },
    {
      "id": "m5DZ",
      "op": "math.mulDivRound",
      "args": [
        "$n.m5EZ",
        "$n.m5NE",
        "$n.uopSafeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m5BR",
      "op": "math.sub",
      "args": [
        "$n.m5TG",
        "$n.m5DZ"
      ]
    },
    {
      "id": "m5Baz",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m5BR"
      ]
    },
    {
      "id": "m5NP",
      "op": "logic.gt",
      "args": [
        "$n.m5NE",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m5CS",
      "op": "logic.if",
      "args": [
        "$n.m5NP",
        "$n.m5Baz",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m5Cr",
      "op": "math.mulDivRound",
      "args": [
        "$n.m5CS",
        "$in.uopKup50Pct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m5RK",
      "op": "math.mulDivRound",
      "args": [
        "$n.m5Cr",
        {
          "int": "50"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m6Prev",
      "op": "math.mul",
      "args": [
        "$in.monthlyGross",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "m6RemC",
      "op": "math.sub",
      "args": [
        "$p.zus30LimitGr",
        "$n.m6Prev"
      ]
    },
    {
      "id": "m6Cb",
      "op": "round.clamp",
      "args": [
        "$n.m6RemC"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m6Em",
      "op": "math.mulDivRound",
      "args": [
        "$n.m6Cb",
        {
          "int": "976"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m6ERe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m6Cb",
        {
          "int": "150"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m6RRe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m6Cb",
        {
          "int": "650"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m6EZ",
      "op": "agg.sum",
      "args": [
        "$n.m6Em",
        "$n.m6ERe",
        "$n.uopEmpChorMo"
      ]
    },
    {
      "id": "m6HB",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m6EZ"
      ]
    },
    {
      "id": "m6H",
      "op": "math.mulDivRound",
      "args": [
        "$n.m6HB",
        {
          "int": "900"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m6RemP",
      "op": "math.sub",
      "args": [
        "$p.pit0LimitAnnualGr",
        "$n.m6Prev"
      ]
    },
    {
      "id": "m6ExC",
      "op": "round.clamp",
      "args": [
        "$n.m6RemP"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m6Ex",
      "op": "logic.if",
      "args": [
        "$in.uopPit0",
        "$n.m6ExC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m6NE",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m6Ex"
      ]
    },
    {
      "id": "m6TG",
      "op": "math.add",
      "args": [
        "$n.m6NE",
        "$n.uopPpkErMo"
      ]
    },
    {
      "id": "m6DZ",
      "op": "math.mulDivRound",
      "args": [
        "$n.m6EZ",
        "$n.m6NE",
        "$n.uopSafeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m6BR",
      "op": "math.sub",
      "args": [
        "$n.m6TG",
        "$n.m6DZ"
      ]
    },
    {
      "id": "m6Baz",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m6BR"
      ]
    },
    {
      "id": "m6NP",
      "op": "logic.gt",
      "args": [
        "$n.m6NE",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m6CS",
      "op": "logic.if",
      "args": [
        "$n.m6NP",
        "$n.m6Baz",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m6Cr",
      "op": "math.mulDivRound",
      "args": [
        "$n.m6CS",
        "$in.uopKup50Pct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m6RK",
      "op": "math.mulDivRound",
      "args": [
        "$n.m6Cr",
        {
          "int": "50"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m7Prev",
      "op": "math.mul",
      "args": [
        "$in.monthlyGross",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "m7RemC",
      "op": "math.sub",
      "args": [
        "$p.zus30LimitGr",
        "$n.m7Prev"
      ]
    },
    {
      "id": "m7Cb",
      "op": "round.clamp",
      "args": [
        "$n.m7RemC"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m7Em",
      "op": "math.mulDivRound",
      "args": [
        "$n.m7Cb",
        {
          "int": "976"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m7ERe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m7Cb",
        {
          "int": "150"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m7RRe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m7Cb",
        {
          "int": "650"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m7EZ",
      "op": "agg.sum",
      "args": [
        "$n.m7Em",
        "$n.m7ERe",
        "$n.uopEmpChorMo"
      ]
    },
    {
      "id": "m7HB",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m7EZ"
      ]
    },
    {
      "id": "m7H",
      "op": "math.mulDivRound",
      "args": [
        "$n.m7HB",
        {
          "int": "900"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m7RemP",
      "op": "math.sub",
      "args": [
        "$p.pit0LimitAnnualGr",
        "$n.m7Prev"
      ]
    },
    {
      "id": "m7ExC",
      "op": "round.clamp",
      "args": [
        "$n.m7RemP"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m7Ex",
      "op": "logic.if",
      "args": [
        "$in.uopPit0",
        "$n.m7ExC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m7NE",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m7Ex"
      ]
    },
    {
      "id": "m7TG",
      "op": "math.add",
      "args": [
        "$n.m7NE",
        "$n.uopPpkErMo"
      ]
    },
    {
      "id": "m7DZ",
      "op": "math.mulDivRound",
      "args": [
        "$n.m7EZ",
        "$n.m7NE",
        "$n.uopSafeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m7BR",
      "op": "math.sub",
      "args": [
        "$n.m7TG",
        "$n.m7DZ"
      ]
    },
    {
      "id": "m7Baz",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m7BR"
      ]
    },
    {
      "id": "m7NP",
      "op": "logic.gt",
      "args": [
        "$n.m7NE",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m7CS",
      "op": "logic.if",
      "args": [
        "$n.m7NP",
        "$n.m7Baz",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m7Cr",
      "op": "math.mulDivRound",
      "args": [
        "$n.m7CS",
        "$in.uopKup50Pct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m7RK",
      "op": "math.mulDivRound",
      "args": [
        "$n.m7Cr",
        {
          "int": "50"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m8Prev",
      "op": "math.mul",
      "args": [
        "$in.monthlyGross",
        {
          "int": "7"
        }
      ]
    },
    {
      "id": "m8RemC",
      "op": "math.sub",
      "args": [
        "$p.zus30LimitGr",
        "$n.m8Prev"
      ]
    },
    {
      "id": "m8Cb",
      "op": "round.clamp",
      "args": [
        "$n.m8RemC"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m8Em",
      "op": "math.mulDivRound",
      "args": [
        "$n.m8Cb",
        {
          "int": "976"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m8ERe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m8Cb",
        {
          "int": "150"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m8RRe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m8Cb",
        {
          "int": "650"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m8EZ",
      "op": "agg.sum",
      "args": [
        "$n.m8Em",
        "$n.m8ERe",
        "$n.uopEmpChorMo"
      ]
    },
    {
      "id": "m8HB",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m8EZ"
      ]
    },
    {
      "id": "m8H",
      "op": "math.mulDivRound",
      "args": [
        "$n.m8HB",
        {
          "int": "900"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m8RemP",
      "op": "math.sub",
      "args": [
        "$p.pit0LimitAnnualGr",
        "$n.m8Prev"
      ]
    },
    {
      "id": "m8ExC",
      "op": "round.clamp",
      "args": [
        "$n.m8RemP"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m8Ex",
      "op": "logic.if",
      "args": [
        "$in.uopPit0",
        "$n.m8ExC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m8NE",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m8Ex"
      ]
    },
    {
      "id": "m8TG",
      "op": "math.add",
      "args": [
        "$n.m8NE",
        "$n.uopPpkErMo"
      ]
    },
    {
      "id": "m8DZ",
      "op": "math.mulDivRound",
      "args": [
        "$n.m8EZ",
        "$n.m8NE",
        "$n.uopSafeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m8BR",
      "op": "math.sub",
      "args": [
        "$n.m8TG",
        "$n.m8DZ"
      ]
    },
    {
      "id": "m8Baz",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m8BR"
      ]
    },
    {
      "id": "m8NP",
      "op": "logic.gt",
      "args": [
        "$n.m8NE",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m8CS",
      "op": "logic.if",
      "args": [
        "$n.m8NP",
        "$n.m8Baz",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m8Cr",
      "op": "math.mulDivRound",
      "args": [
        "$n.m8CS",
        "$in.uopKup50Pct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m8RK",
      "op": "math.mulDivRound",
      "args": [
        "$n.m8Cr",
        {
          "int": "50"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m9Prev",
      "op": "math.mul",
      "args": [
        "$in.monthlyGross",
        {
          "int": "8"
        }
      ]
    },
    {
      "id": "m9RemC",
      "op": "math.sub",
      "args": [
        "$p.zus30LimitGr",
        "$n.m9Prev"
      ]
    },
    {
      "id": "m9Cb",
      "op": "round.clamp",
      "args": [
        "$n.m9RemC"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m9Em",
      "op": "math.mulDivRound",
      "args": [
        "$n.m9Cb",
        {
          "int": "976"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m9ERe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m9Cb",
        {
          "int": "150"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m9RRe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m9Cb",
        {
          "int": "650"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m9EZ",
      "op": "agg.sum",
      "args": [
        "$n.m9Em",
        "$n.m9ERe",
        "$n.uopEmpChorMo"
      ]
    },
    {
      "id": "m9HB",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m9EZ"
      ]
    },
    {
      "id": "m9H",
      "op": "math.mulDivRound",
      "args": [
        "$n.m9HB",
        {
          "int": "900"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m9RemP",
      "op": "math.sub",
      "args": [
        "$p.pit0LimitAnnualGr",
        "$n.m9Prev"
      ]
    },
    {
      "id": "m9ExC",
      "op": "round.clamp",
      "args": [
        "$n.m9RemP"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m9Ex",
      "op": "logic.if",
      "args": [
        "$in.uopPit0",
        "$n.m9ExC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m9NE",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m9Ex"
      ]
    },
    {
      "id": "m9TG",
      "op": "math.add",
      "args": [
        "$n.m9NE",
        "$n.uopPpkErMo"
      ]
    },
    {
      "id": "m9DZ",
      "op": "math.mulDivRound",
      "args": [
        "$n.m9EZ",
        "$n.m9NE",
        "$n.uopSafeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m9BR",
      "op": "math.sub",
      "args": [
        "$n.m9TG",
        "$n.m9DZ"
      ]
    },
    {
      "id": "m9Baz",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m9BR"
      ]
    },
    {
      "id": "m9NP",
      "op": "logic.gt",
      "args": [
        "$n.m9NE",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m9CS",
      "op": "logic.if",
      "args": [
        "$n.m9NP",
        "$n.m9Baz",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m9Cr",
      "op": "math.mulDivRound",
      "args": [
        "$n.m9CS",
        "$in.uopKup50Pct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m9RK",
      "op": "math.mulDivRound",
      "args": [
        "$n.m9Cr",
        {
          "int": "50"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m10Prev",
      "op": "math.mul",
      "args": [
        "$in.monthlyGross",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "m10RemC",
      "op": "math.sub",
      "args": [
        "$p.zus30LimitGr",
        "$n.m10Prev"
      ]
    },
    {
      "id": "m10Cb",
      "op": "round.clamp",
      "args": [
        "$n.m10RemC"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m10Em",
      "op": "math.mulDivRound",
      "args": [
        "$n.m10Cb",
        {
          "int": "976"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m10ERe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m10Cb",
        {
          "int": "150"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m10RRe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m10Cb",
        {
          "int": "650"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m10EZ",
      "op": "agg.sum",
      "args": [
        "$n.m10Em",
        "$n.m10ERe",
        "$n.uopEmpChorMo"
      ]
    },
    {
      "id": "m10HB",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m10EZ"
      ]
    },
    {
      "id": "m10H",
      "op": "math.mulDivRound",
      "args": [
        "$n.m10HB",
        {
          "int": "900"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m10RemP",
      "op": "math.sub",
      "args": [
        "$p.pit0LimitAnnualGr",
        "$n.m10Prev"
      ]
    },
    {
      "id": "m10ExC",
      "op": "round.clamp",
      "args": [
        "$n.m10RemP"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m10Ex",
      "op": "logic.if",
      "args": [
        "$in.uopPit0",
        "$n.m10ExC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m10NE",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m10Ex"
      ]
    },
    {
      "id": "m10TG",
      "op": "math.add",
      "args": [
        "$n.m10NE",
        "$n.uopPpkErMo"
      ]
    },
    {
      "id": "m10DZ",
      "op": "math.mulDivRound",
      "args": [
        "$n.m10EZ",
        "$n.m10NE",
        "$n.uopSafeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m10BR",
      "op": "math.sub",
      "args": [
        "$n.m10TG",
        "$n.m10DZ"
      ]
    },
    {
      "id": "m10Baz",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m10BR"
      ]
    },
    {
      "id": "m10NP",
      "op": "logic.gt",
      "args": [
        "$n.m10NE",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m10CS",
      "op": "logic.if",
      "args": [
        "$n.m10NP",
        "$n.m10Baz",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m10Cr",
      "op": "math.mulDivRound",
      "args": [
        "$n.m10CS",
        "$in.uopKup50Pct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m10RK",
      "op": "math.mulDivRound",
      "args": [
        "$n.m10Cr",
        {
          "int": "50"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m11Prev",
      "op": "math.mul",
      "args": [
        "$in.monthlyGross",
        {
          "int": "10"
        }
      ]
    },
    {
      "id": "m11RemC",
      "op": "math.sub",
      "args": [
        "$p.zus30LimitGr",
        "$n.m11Prev"
      ]
    },
    {
      "id": "m11Cb",
      "op": "round.clamp",
      "args": [
        "$n.m11RemC"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m11Em",
      "op": "math.mulDivRound",
      "args": [
        "$n.m11Cb",
        {
          "int": "976"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m11ERe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m11Cb",
        {
          "int": "150"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m11RRe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m11Cb",
        {
          "int": "650"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m11EZ",
      "op": "agg.sum",
      "args": [
        "$n.m11Em",
        "$n.m11ERe",
        "$n.uopEmpChorMo"
      ]
    },
    {
      "id": "m11HB",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m11EZ"
      ]
    },
    {
      "id": "m11H",
      "op": "math.mulDivRound",
      "args": [
        "$n.m11HB",
        {
          "int": "900"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m11RemP",
      "op": "math.sub",
      "args": [
        "$p.pit0LimitAnnualGr",
        "$n.m11Prev"
      ]
    },
    {
      "id": "m11ExC",
      "op": "round.clamp",
      "args": [
        "$n.m11RemP"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m11Ex",
      "op": "logic.if",
      "args": [
        "$in.uopPit0",
        "$n.m11ExC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m11NE",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m11Ex"
      ]
    },
    {
      "id": "m11TG",
      "op": "math.add",
      "args": [
        "$n.m11NE",
        "$n.uopPpkErMo"
      ]
    },
    {
      "id": "m11DZ",
      "op": "math.mulDivRound",
      "args": [
        "$n.m11EZ",
        "$n.m11NE",
        "$n.uopSafeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m11BR",
      "op": "math.sub",
      "args": [
        "$n.m11TG",
        "$n.m11DZ"
      ]
    },
    {
      "id": "m11Baz",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m11BR"
      ]
    },
    {
      "id": "m11NP",
      "op": "logic.gt",
      "args": [
        "$n.m11NE",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m11CS",
      "op": "logic.if",
      "args": [
        "$n.m11NP",
        "$n.m11Baz",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m11Cr",
      "op": "math.mulDivRound",
      "args": [
        "$n.m11CS",
        "$in.uopKup50Pct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m11RK",
      "op": "math.mulDivRound",
      "args": [
        "$n.m11Cr",
        {
          "int": "50"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m12Prev",
      "op": "math.mul",
      "args": [
        "$in.monthlyGross",
        {
          "int": "11"
        }
      ]
    },
    {
      "id": "m12RemC",
      "op": "math.sub",
      "args": [
        "$p.zus30LimitGr",
        "$n.m12Prev"
      ]
    },
    {
      "id": "m12Cb",
      "op": "round.clamp",
      "args": [
        "$n.m12RemC"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m12Em",
      "op": "math.mulDivRound",
      "args": [
        "$n.m12Cb",
        {
          "int": "976"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m12ERe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m12Cb",
        {
          "int": "150"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m12RRe",
      "op": "math.mulDivRound",
      "args": [
        "$n.m12Cb",
        {
          "int": "650"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m12EZ",
      "op": "agg.sum",
      "args": [
        "$n.m12Em",
        "$n.m12ERe",
        "$n.uopEmpChorMo"
      ]
    },
    {
      "id": "m12HB",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m12EZ"
      ]
    },
    {
      "id": "m12H",
      "op": "math.mulDivRound",
      "args": [
        "$n.m12HB",
        {
          "int": "900"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m12RemP",
      "op": "math.sub",
      "args": [
        "$p.pit0LimitAnnualGr",
        "$n.m12Prev"
      ]
    },
    {
      "id": "m12ExC",
      "op": "round.clamp",
      "args": [
        "$n.m12RemP"
      ],
      "clampMin": {
        "int": "0"
      },
      "clampMax": "$in.monthlyGross"
    },
    {
      "id": "m12Ex",
      "op": "logic.if",
      "args": [
        "$in.uopPit0",
        "$n.m12ExC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m12NE",
      "op": "math.sub",
      "args": [
        "$in.monthlyGross",
        "$n.m12Ex"
      ]
    },
    {
      "id": "m12TG",
      "op": "math.add",
      "args": [
        "$n.m12NE",
        "$n.uopPpkErMo"
      ]
    },
    {
      "id": "m12DZ",
      "op": "math.mulDivRound",
      "args": [
        "$n.m12EZ",
        "$n.m12NE",
        "$n.uopSafeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m12BR",
      "op": "math.sub",
      "args": [
        "$n.m12TG",
        "$n.m12DZ"
      ]
    },
    {
      "id": "m12Baz",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.m12BR"
      ]
    },
    {
      "id": "m12NP",
      "op": "logic.gt",
      "args": [
        "$n.m12NE",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m12CS",
      "op": "logic.if",
      "args": [
        "$n.m12NP",
        "$n.m12Baz",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m12Cr",
      "op": "math.mulDivRound",
      "args": [
        "$n.m12CS",
        "$in.uopKup50Pct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m12RK",
      "op": "math.mulDivRound",
      "args": [
        "$n.m12Cr",
        {
          "int": "50"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "m1CU",
      "op": "math.min",
      "args": [
        "$p.kup50LimitAnnualGr",
        "$n.m1RK"
      ]
    },
    {
      "id": "m1KR",
      "op": "math.add",
      "args": [
        "$n.m1CU",
        "$n.uopStdKup"
      ]
    },
    {
      "id": "m1KC",
      "op": "math.min",
      "args": [
        "$n.m1Baz",
        "$n.m1KR"
      ]
    },
    {
      "id": "m1K",
      "op": "logic.if",
      "args": [
        "$n.m1NP",
        "$n.m1KC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m1TB",
      "op": "math.sub",
      "args": [
        "$n.m1Baz",
        "$n.m1K"
      ]
    },
    {
      "id": "m2RS",
      "op": "agg.sum",
      "args": [
        "$n.m1RK",
        "$n.m2RK"
      ],
      "missingPolicy": "reject",
      "emptyPolicy": "zero"
    },
    {
      "id": "m2CU",
      "op": "math.min",
      "args": [
        "$p.kup50LimitAnnualGr",
        "$n.m2RS"
      ]
    },
    {
      "id": "m2K5",
      "op": "math.sub",
      "args": [
        "$n.m2CU",
        "$n.m1CU"
      ]
    },
    {
      "id": "m2KR",
      "op": "math.add",
      "args": [
        "$n.m2K5",
        "$n.uopStdKup"
      ]
    },
    {
      "id": "m2KC",
      "op": "math.min",
      "args": [
        "$n.m2Baz",
        "$n.m2KR"
      ]
    },
    {
      "id": "m2K",
      "op": "logic.if",
      "args": [
        "$n.m2NP",
        "$n.m2KC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m2TB",
      "op": "math.sub",
      "args": [
        "$n.m2Baz",
        "$n.m2K"
      ]
    },
    {
      "id": "m3RS",
      "op": "agg.sum",
      "args": [
        "$n.m1RK",
        "$n.m2RK",
        "$n.m3RK"
      ],
      "missingPolicy": "reject",
      "emptyPolicy": "zero"
    },
    {
      "id": "m3CU",
      "op": "math.min",
      "args": [
        "$p.kup50LimitAnnualGr",
        "$n.m3RS"
      ]
    },
    {
      "id": "m3K5",
      "op": "math.sub",
      "args": [
        "$n.m3CU",
        "$n.m2CU"
      ]
    },
    {
      "id": "m3KR",
      "op": "math.add",
      "args": [
        "$n.m3K5",
        "$n.uopStdKup"
      ]
    },
    {
      "id": "m3KC",
      "op": "math.min",
      "args": [
        "$n.m3Baz",
        "$n.m3KR"
      ]
    },
    {
      "id": "m3K",
      "op": "logic.if",
      "args": [
        "$n.m3NP",
        "$n.m3KC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m3TB",
      "op": "math.sub",
      "args": [
        "$n.m3Baz",
        "$n.m3K"
      ]
    },
    {
      "id": "m4RS",
      "op": "agg.sum",
      "args": [
        "$n.m1RK",
        "$n.m2RK",
        "$n.m3RK",
        "$n.m4RK"
      ],
      "missingPolicy": "reject",
      "emptyPolicy": "zero"
    },
    {
      "id": "m4CU",
      "op": "math.min",
      "args": [
        "$p.kup50LimitAnnualGr",
        "$n.m4RS"
      ]
    },
    {
      "id": "m4K5",
      "op": "math.sub",
      "args": [
        "$n.m4CU",
        "$n.m3CU"
      ]
    },
    {
      "id": "m4KR",
      "op": "math.add",
      "args": [
        "$n.m4K5",
        "$n.uopStdKup"
      ]
    },
    {
      "id": "m4KC",
      "op": "math.min",
      "args": [
        "$n.m4Baz",
        "$n.m4KR"
      ]
    },
    {
      "id": "m4K",
      "op": "logic.if",
      "args": [
        "$n.m4NP",
        "$n.m4KC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m4TB",
      "op": "math.sub",
      "args": [
        "$n.m4Baz",
        "$n.m4K"
      ]
    },
    {
      "id": "m5RS",
      "op": "agg.sum",
      "args": [
        "$n.m1RK",
        "$n.m2RK",
        "$n.m3RK",
        "$n.m4RK",
        "$n.m5RK"
      ],
      "missingPolicy": "reject",
      "emptyPolicy": "zero"
    },
    {
      "id": "m5CU",
      "op": "math.min",
      "args": [
        "$p.kup50LimitAnnualGr",
        "$n.m5RS"
      ]
    },
    {
      "id": "m5K5",
      "op": "math.sub",
      "args": [
        "$n.m5CU",
        "$n.m4CU"
      ]
    },
    {
      "id": "m5KR",
      "op": "math.add",
      "args": [
        "$n.m5K5",
        "$n.uopStdKup"
      ]
    },
    {
      "id": "m5KC",
      "op": "math.min",
      "args": [
        "$n.m5Baz",
        "$n.m5KR"
      ]
    },
    {
      "id": "m5K",
      "op": "logic.if",
      "args": [
        "$n.m5NP",
        "$n.m5KC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m5TB",
      "op": "math.sub",
      "args": [
        "$n.m5Baz",
        "$n.m5K"
      ]
    },
    {
      "id": "m6RS",
      "op": "agg.sum",
      "args": [
        "$n.m1RK",
        "$n.m2RK",
        "$n.m3RK",
        "$n.m4RK",
        "$n.m5RK",
        "$n.m6RK"
      ],
      "missingPolicy": "reject",
      "emptyPolicy": "zero"
    },
    {
      "id": "m6CU",
      "op": "math.min",
      "args": [
        "$p.kup50LimitAnnualGr",
        "$n.m6RS"
      ]
    },
    {
      "id": "m6K5",
      "op": "math.sub",
      "args": [
        "$n.m6CU",
        "$n.m5CU"
      ]
    },
    {
      "id": "m6KR",
      "op": "math.add",
      "args": [
        "$n.m6K5",
        "$n.uopStdKup"
      ]
    },
    {
      "id": "m6KC",
      "op": "math.min",
      "args": [
        "$n.m6Baz",
        "$n.m6KR"
      ]
    },
    {
      "id": "m6K",
      "op": "logic.if",
      "args": [
        "$n.m6NP",
        "$n.m6KC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m6TB",
      "op": "math.sub",
      "args": [
        "$n.m6Baz",
        "$n.m6K"
      ]
    },
    {
      "id": "m7RS",
      "op": "agg.sum",
      "args": [
        "$n.m1RK",
        "$n.m2RK",
        "$n.m3RK",
        "$n.m4RK",
        "$n.m5RK",
        "$n.m6RK",
        "$n.m7RK"
      ],
      "missingPolicy": "reject",
      "emptyPolicy": "zero"
    },
    {
      "id": "m7CU",
      "op": "math.min",
      "args": [
        "$p.kup50LimitAnnualGr",
        "$n.m7RS"
      ]
    },
    {
      "id": "m7K5",
      "op": "math.sub",
      "args": [
        "$n.m7CU",
        "$n.m6CU"
      ]
    },
    {
      "id": "m7KR",
      "op": "math.add",
      "args": [
        "$n.m7K5",
        "$n.uopStdKup"
      ]
    },
    {
      "id": "m7KC",
      "op": "math.min",
      "args": [
        "$n.m7Baz",
        "$n.m7KR"
      ]
    },
    {
      "id": "m7K",
      "op": "logic.if",
      "args": [
        "$n.m7NP",
        "$n.m7KC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m7TB",
      "op": "math.sub",
      "args": [
        "$n.m7Baz",
        "$n.m7K"
      ]
    },
    {
      "id": "m8RS",
      "op": "agg.sum",
      "args": [
        "$n.m1RK",
        "$n.m2RK",
        "$n.m3RK",
        "$n.m4RK",
        "$n.m5RK",
        "$n.m6RK",
        "$n.m7RK",
        "$n.m8RK"
      ],
      "missingPolicy": "reject",
      "emptyPolicy": "zero"
    },
    {
      "id": "m8CU",
      "op": "math.min",
      "args": [
        "$p.kup50LimitAnnualGr",
        "$n.m8RS"
      ]
    },
    {
      "id": "m8K5",
      "op": "math.sub",
      "args": [
        "$n.m8CU",
        "$n.m7CU"
      ]
    },
    {
      "id": "m8KR",
      "op": "math.add",
      "args": [
        "$n.m8K5",
        "$n.uopStdKup"
      ]
    },
    {
      "id": "m8KC",
      "op": "math.min",
      "args": [
        "$n.m8Baz",
        "$n.m8KR"
      ]
    },
    {
      "id": "m8K",
      "op": "logic.if",
      "args": [
        "$n.m8NP",
        "$n.m8KC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m8TB",
      "op": "math.sub",
      "args": [
        "$n.m8Baz",
        "$n.m8K"
      ]
    },
    {
      "id": "m9RS",
      "op": "agg.sum",
      "args": [
        "$n.m1RK",
        "$n.m2RK",
        "$n.m3RK",
        "$n.m4RK",
        "$n.m5RK",
        "$n.m6RK",
        "$n.m7RK",
        "$n.m8RK",
        "$n.m9RK"
      ],
      "missingPolicy": "reject",
      "emptyPolicy": "zero"
    },
    {
      "id": "m9CU",
      "op": "math.min",
      "args": [
        "$p.kup50LimitAnnualGr",
        "$n.m9RS"
      ]
    },
    {
      "id": "m9K5",
      "op": "math.sub",
      "args": [
        "$n.m9CU",
        "$n.m8CU"
      ]
    },
    {
      "id": "m9KR",
      "op": "math.add",
      "args": [
        "$n.m9K5",
        "$n.uopStdKup"
      ]
    },
    {
      "id": "m9KC",
      "op": "math.min",
      "args": [
        "$n.m9Baz",
        "$n.m9KR"
      ]
    },
    {
      "id": "m9K",
      "op": "logic.if",
      "args": [
        "$n.m9NP",
        "$n.m9KC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m9TB",
      "op": "math.sub",
      "args": [
        "$n.m9Baz",
        "$n.m9K"
      ]
    },
    {
      "id": "m10RS",
      "op": "agg.sum",
      "args": [
        "$n.m1RK",
        "$n.m2RK",
        "$n.m3RK",
        "$n.m4RK",
        "$n.m5RK",
        "$n.m6RK",
        "$n.m7RK",
        "$n.m8RK",
        "$n.m9RK",
        "$n.m10RK"
      ],
      "missingPolicy": "reject",
      "emptyPolicy": "zero"
    },
    {
      "id": "m10CU",
      "op": "math.min",
      "args": [
        "$p.kup50LimitAnnualGr",
        "$n.m10RS"
      ]
    },
    {
      "id": "m10K5",
      "op": "math.sub",
      "args": [
        "$n.m10CU",
        "$n.m9CU"
      ]
    },
    {
      "id": "m10KR",
      "op": "math.add",
      "args": [
        "$n.m10K5",
        "$n.uopStdKup"
      ]
    },
    {
      "id": "m10KC",
      "op": "math.min",
      "args": [
        "$n.m10Baz",
        "$n.m10KR"
      ]
    },
    {
      "id": "m10K",
      "op": "logic.if",
      "args": [
        "$n.m10NP",
        "$n.m10KC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m10TB",
      "op": "math.sub",
      "args": [
        "$n.m10Baz",
        "$n.m10K"
      ]
    },
    {
      "id": "m11RS",
      "op": "agg.sum",
      "args": [
        "$n.m1RK",
        "$n.m2RK",
        "$n.m3RK",
        "$n.m4RK",
        "$n.m5RK",
        "$n.m6RK",
        "$n.m7RK",
        "$n.m8RK",
        "$n.m9RK",
        "$n.m10RK",
        "$n.m11RK"
      ],
      "missingPolicy": "reject",
      "emptyPolicy": "zero"
    },
    {
      "id": "m11CU",
      "op": "math.min",
      "args": [
        "$p.kup50LimitAnnualGr",
        "$n.m11RS"
      ]
    },
    {
      "id": "m11K5",
      "op": "math.sub",
      "args": [
        "$n.m11CU",
        "$n.m10CU"
      ]
    },
    {
      "id": "m11KR",
      "op": "math.add",
      "args": [
        "$n.m11K5",
        "$n.uopStdKup"
      ]
    },
    {
      "id": "m11KC",
      "op": "math.min",
      "args": [
        "$n.m11Baz",
        "$n.m11KR"
      ]
    },
    {
      "id": "m11K",
      "op": "logic.if",
      "args": [
        "$n.m11NP",
        "$n.m11KC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m11TB",
      "op": "math.sub",
      "args": [
        "$n.m11Baz",
        "$n.m11K"
      ]
    },
    {
      "id": "m12RS",
      "op": "agg.sum",
      "args": [
        "$n.m1RK",
        "$n.m2RK",
        "$n.m3RK",
        "$n.m4RK",
        "$n.m5RK",
        "$n.m6RK",
        "$n.m7RK",
        "$n.m8RK",
        "$n.m9RK",
        "$n.m10RK",
        "$n.m11RK",
        "$n.m12RK"
      ],
      "missingPolicy": "reject",
      "emptyPolicy": "zero"
    },
    {
      "id": "m12CU",
      "op": "math.min",
      "args": [
        "$p.kup50LimitAnnualGr",
        "$n.m12RS"
      ]
    },
    {
      "id": "m12K5",
      "op": "math.sub",
      "args": [
        "$n.m12CU",
        "$n.m11CU"
      ]
    },
    {
      "id": "m12KR",
      "op": "math.add",
      "args": [
        "$n.m12K5",
        "$n.uopStdKup"
      ]
    },
    {
      "id": "m12KC",
      "op": "math.min",
      "args": [
        "$n.m12Baz",
        "$n.m12KR"
      ]
    },
    {
      "id": "m12K",
      "op": "logic.if",
      "args": [
        "$n.m12NP",
        "$n.m12KC",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "m12TB",
      "op": "math.sub",
      "args": [
        "$n.m12Baz",
        "$n.m12K"
      ]
    },
    {
      "id": "uopAnnualEmpZus",
      "op": "agg.sum",
      "args": [
        "$n.m1EZ",
        "$n.m2EZ",
        "$n.m3EZ",
        "$n.m4EZ",
        "$n.m5EZ",
        "$n.m6EZ",
        "$n.m7EZ",
        "$n.m8EZ",
        "$n.m9EZ",
        "$n.m10EZ",
        "$n.m11EZ",
        "$n.m12EZ"
      ]
    },
    {
      "id": "uopErFixMo",
      "op": "agg.sum",
      "args": [
        "$n.uopErWypMo",
        "$n.uopErFpMo",
        "$n.uopErFgspMo"
      ]
    },
    {
      "id": "uopErFixYr",
      "op": "math.mul",
      "args": [
        "$n.uopErFixMo",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "uopAnnualErZus",
      "op": "agg.sum",
      "args": [
        "$n.m1Em",
        "$n.m2Em",
        "$n.m3Em",
        "$n.m4Em",
        "$n.m5Em",
        "$n.m6Em",
        "$n.m7Em",
        "$n.m8Em",
        "$n.m9Em",
        "$n.m10Em",
        "$n.m11Em",
        "$n.m12Em",
        "$n.m1RRe",
        "$n.m2RRe",
        "$n.m3RRe",
        "$n.m4RRe",
        "$n.m5RRe",
        "$n.m6RRe",
        "$n.m7RRe",
        "$n.m8RRe",
        "$n.m9RRe",
        "$n.m10RRe",
        "$n.m11RRe",
        "$n.m12RRe",
        "$n.uopErFixYr"
      ]
    },
    {
      "id": "uopAnnualHealth",
      "op": "agg.sum",
      "args": [
        "$n.m1H",
        "$n.m2H",
        "$n.m3H",
        "$n.m4H",
        "$n.m5H",
        "$n.m6H",
        "$n.m7H",
        "$n.m8H",
        "$n.m9H",
        "$n.m10H",
        "$n.m11H",
        "$n.m12H"
      ]
    },
    {
      "id": "uopAnnualTaxBase",
      "op": "agg.sum",
      "args": [
        "$n.m1TB",
        "$n.m2TB",
        "$n.m3TB",
        "$n.m4TB",
        "$n.m5TB",
        "$n.m6TB",
        "$n.m7TB",
        "$n.m8TB",
        "$n.m9TB",
        "$n.m10TB",
        "$n.m11TB",
        "$n.m12TB"
      ]
    },
    {
      "id": "uopRBase",
      "op": "round.clamp",
      "args": [
        "$n.uopAnnualTaxBase"
      ],
      "step": 100,
      "rounding": "HALF_UP"
    },
    {
      "id": "uopTier",
      "op": "tier.progressive",
      "args": [
        "$n.uopRBase",
        "$p.skalaBrackets"
      ],
      "rateDenominator": 10000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "uopAC",
      "op": "math.sub",
      "args": [
        "$n.uopTier",
        "$p.skalaReducingAnnualGr"
      ]
    },
    {
      "id": "uopACPos",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.uopAC"
      ]
    },
    {
      "id": "uopSolEx",
      "op": "math.sub",
      "args": [
        "$n.uopRBase",
        "$p.solidarityThresholdGr"
      ]
    },
    {
      "id": "uopSolPos",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.uopSolEx"
      ]
    },
    {
      "id": "uopSol",
      "op": "math.mulDivRound",
      "args": [
        "$n.uopSolPos",
        {
          "int": "4"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "uopPitSum",
      "op": "math.add",
      "args": [
        "$n.uopACPos",
        "$n.uopSol"
      ]
    },
    {
      "id": "uopPit",
      "op": "round.clamp",
      "args": [
        "$n.uopPitSum"
      ],
      "step": 100,
      "rounding": "HALF_UP"
    },
    {
      "id": "uopPit32",
      "op": "logic.gt",
      "args": [
        "$n.uopRBase",
        "$p.skalaThresholdGr"
      ]
    },
    {
      "id": "uopTotalDeductions",
      "op": "agg.sum",
      "args": [
        "$n.uopAnnualEmpZus",
        "$n.uopAnnualHealth",
        "$n.uopPit",
        "$n.uopAnnualPpkEmp"
      ]
    },
    {
      "id": "uopAnnualNet",
      "op": "math.sub",
      "args": [
        "$n.uopAnnualGross",
        "$n.uopTotalDeductions"
      ]
    },
    {
      "id": "uopAnnualEmployerCost",
      "op": "agg.sum",
      "args": [
        "$n.uopAnnualGross",
        "$n.uopAnnualErZus",
        "$n.uopAnnualPpkEr"
      ]
    },
    {
      "id": "uopMonthlyEmployerCost",
      "op": "math.divRound",
      "args": [
        "$n.uopAnnualEmployerCost",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "uopCapCrossed",
      "op": "logic.gt",
      "args": [
        "$n.uopAnnualGross",
        "$p.zus30LimitGr"
      ]
    },
    {
      "id": "uopCapQuot",
      "op": "math.divRound",
      "args": [
        "$p.zus30LimitGr",
        "$n.uopSafeGross"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "uopCapMonthRaw",
      "op": "math.add",
      "args": [
        "$n.uopCapQuot",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "uopZusCapMonth",
      "op": "logic.if",
      "args": [
        "$n.uopCapCrossed",
        "$n.uopCapMonthRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isEmployerCost",
      "op": "logic.eq",
      "args": [
        "$in.compareMode",
        {
          "literal": "employerCost"
        }
      ]
    },
    {
      "id": "b2bMonthlyInvoice",
      "op": "logic.if",
      "args": [
        "$n.isEmployerCost",
        "$n.uopMonthlyEmployerCost",
        "$in.monthlyGross"
      ]
    },
    {
      "id": "b2bNominalAnnualRev",
      "op": "math.mul",
      "args": [
        "$n.b2bMonthlyInvoice",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "b2bWorkDays",
      "op": "math.sub",
      "args": [
        {
          "int": "252"
        },
        "$in.b2bVacationDays"
      ]
    },
    {
      "id": "b2bAnnualRevenue",
      "op": "math.mulDivRound",
      "args": [
        "$n.b2bNominalAnnualRev",
        "$n.b2bWorkDays",
        {
          "int": "252"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "b2bAnnualCostsRaw",
      "op": "math.mul",
      "args": [
        "$in.b2bCosts",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "b2bAnnualCosts",
      "op": "math.min",
      "args": [
        "$n.b2bAnnualRevenue",
        "$n.b2bAnnualCostsRaw"
      ]
    },
    {
      "id": "b2bZusBaseMo",
      "op": "lookup.exact",
      "args": [
        "$p.zusMonthly",
        "$in.b2bZusTier"
      ],
      "field": "baseSpoleczne"
    },
    {
      "id": "b2bZusChorMoVal",
      "op": "lookup.exact",
      "args": [
        "$p.zusMonthly",
        "$in.b2bZusTier"
      ],
      "field": "chorobowa"
    },
    {
      "id": "b2bZusChorMo",
      "op": "logic.if",
      "args": [
        "$in.b2bChorobowe",
        "$n.b2bZusChorMoVal",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "b2bZusSpoleczneMo",
      "op": "math.add",
      "args": [
        "$n.b2bZusBaseMo",
        "$n.b2bZusChorMo"
      ]
    },
    {
      "id": "b2bFpMo",
      "op": "lookup.exact",
      "args": [
        "$p.zusMonthly",
        "$in.b2bZusTier"
      ],
      "field": "fp"
    },
    {
      "id": "b2bAnnualZusSpoleczne",
      "op": "math.mul",
      "args": [
        "$n.b2bZusSpoleczneMo",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "b2bAnnualFp",
      "op": "math.mul",
      "args": [
        "$n.b2bFpMo",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "b2bAnnualZusTotal",
      "op": "math.add",
      "args": [
        "$n.b2bAnnualZusSpoleczne",
        "$n.b2bAnnualFp"
      ]
    },
    {
      "id": "b2bRevMinusCostsRaw",
      "op": "math.sub",
      "args": [
        "$n.b2bAnnualRevenue",
        "$n.b2bAnnualCostsRaw"
      ]
    },
    {
      "id": "b2bRevMinusCosts",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.b2bRevMinusCostsRaw"
      ]
    },
    {
      "id": "b2bRemAfterZus",
      "op": "math.sub",
      "args": [
        "$n.b2bRevMinusCosts",
        "$n.b2bAnnualZusTotal"
      ]
    },
    {
      "id": "b2bIncBeforeHealth",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.b2bRemAfterZus"
      ]
    },
    {
      "id": "b2bMinHealthAnnual",
      "op": "math.mul",
      "args": [
        "$p.minHealthGr",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "rycRevAfterZusRaw",
      "op": "math.sub",
      "args": [
        "$n.b2bAnnualRevenue",
        "$n.b2bAnnualZusSpoleczne"
      ]
    },
    {
      "id": "rycRevAfterZus",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.rycRevAfterZusRaw"
      ]
    },
    {
      "id": "rycHealthMo",
      "op": "lookup.range",
      "args": [
        "$p.ryczaltHealthTiers",
        "$n.rycRevAfterZus"
      ],
      "field": "monthlyGr"
    },
    {
      "id": "rycHealthTier",
      "op": "lookup.range",
      "args": [
        "$p.ryczaltHealthTiers",
        "$n.rycRevAfterZus"
      ],
      "field": "tier"
    },
    {
      "id": "rycAnnualHealth",
      "op": "math.mul",
      "args": [
        "$n.rycHealthMo",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "rycHealthDed",
      "op": "math.divRound",
      "args": [
        "$n.rycAnnualHealth",
        {
          "int": "2"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rycBaseRaw",
      "op": "math.sub",
      "args": [
        "$n.rycRevAfterZusRaw",
        "$n.rycHealthDed"
      ]
    },
    {
      "id": "rycTaxBase",
      "op": "round.clamp",
      "args": [
        "$n.rycBaseRaw"
      ],
      "clampMin": {
        "int": "0"
      },
      "step": 100,
      "rounding": "HALF_UP"
    },
    {
      "id": "rycRateBps",
      "op": "lookup.exact",
      "args": [
        "$p.ryczaltRatesBps",
        "$in.ryczaltRate"
      ],
      "field": "bps"
    },
    {
      "id": "rycPitRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.rycTaxBase",
        "$n.rycRateBps",
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rycAnnualPit",
      "op": "round.clamp",
      "args": [
        "$n.rycPitRaw"
      ],
      "step": 100,
      "rounding": "HALF_UP"
    },
    {
      "id": "rycNet1",
      "op": "math.sub",
      "args": [
        "$n.b2bRemAfterZus",
        "$n.rycAnnualHealth"
      ]
    },
    {
      "id": "rycAnnualNet",
      "op": "math.sub",
      "args": [
        "$n.rycNet1",
        "$n.rycAnnualPit"
      ]
    },
    {
      "id": "rycTotalBurden",
      "op": "agg.sum",
      "args": [
        "$n.b2bAnnualZusTotal",
        "$n.rycAnnualHealth",
        "$n.rycAnnualPit"
      ]
    },
    {
      "id": "linHealthRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.b2bIncBeforeHealth",
        {
          "int": "490"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "linAnnualHealth",
      "op": "math.max",
      "args": [
        "$n.b2bMinHealthAnnual",
        "$n.linHealthRaw"
      ]
    },
    {
      "id": "linHealthDed",
      "op": "math.min",
      "args": [
        "$n.linAnnualHealth",
        "$p.liniowyHealthDeductCapGr"
      ]
    },
    {
      "id": "linBaseRaw",
      "op": "math.sub",
      "args": [
        "$n.b2bIncBeforeHealth",
        "$n.linHealthDed"
      ]
    },
    {
      "id": "linTaxBase",
      "op": "round.clamp",
      "args": [
        "$n.linBaseRaw"
      ],
      "clampMin": {
        "int": "0"
      },
      "step": 100,
      "rounding": "HALF_UP"
    },
    {
      "id": "linPitBase",
      "op": "math.mulDivRound",
      "args": [
        "$n.linTaxBase",
        {
          "int": "1900"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "linSolExRaw",
      "op": "math.sub",
      "args": [
        "$n.linTaxBase",
        "$p.solidarityThresholdGr"
      ]
    },
    {
      "id": "linSolEx",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.linSolExRaw"
      ]
    },
    {
      "id": "linSol",
      "op": "math.mulDivRound",
      "args": [
        "$n.linSolEx",
        {
          "int": "4"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "linPitSum",
      "op": "math.add",
      "args": [
        "$n.linPitBase",
        "$n.linSol"
      ]
    },
    {
      "id": "linAnnualPit",
      "op": "round.clamp",
      "args": [
        "$n.linPitSum"
      ],
      "step": 100,
      "rounding": "HALF_UP"
    },
    {
      "id": "linNet1",
      "op": "math.sub",
      "args": [
        "$n.b2bRemAfterZus",
        "$n.linAnnualHealth"
      ]
    },
    {
      "id": "linAnnualNet",
      "op": "math.sub",
      "args": [
        "$n.linNet1",
        "$n.linAnnualPit"
      ]
    },
    {
      "id": "linTotalBurden",
      "op": "agg.sum",
      "args": [
        "$n.b2bAnnualZusTotal",
        "$n.linAnnualHealth",
        "$n.linAnnualPit"
      ]
    },
    {
      "id": "skaHealthRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.b2bIncBeforeHealth",
        {
          "int": "900"
        },
        {
          "int": "10000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "skaAnnualHealth",
      "op": "math.max",
      "args": [
        "$n.b2bMinHealthAnnual",
        "$n.skaHealthRaw"
      ]
    },
    {
      "id": "skaRBase",
      "op": "round.clamp",
      "args": [
        "$n.b2bIncBeforeHealth"
      ],
      "step": 100,
      "rounding": "HALF_UP"
    },
    {
      "id": "skaTier",
      "op": "tier.progressive",
      "args": [
        "$n.skaRBase",
        "$p.skalaBrackets"
      ],
      "rateDenominator": 10000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "skaAC",
      "op": "math.sub",
      "args": [
        "$n.skaTier",
        "$p.skalaReducingAnnualGr"
      ]
    },
    {
      "id": "skaACPos",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.skaAC"
      ]
    },
    {
      "id": "skaSolEx",
      "op": "math.sub",
      "args": [
        "$n.skaRBase",
        "$p.solidarityThresholdGr"
      ]
    },
    {
      "id": "skaSolPos",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.skaSolEx"
      ]
    },
    {
      "id": "skaSol",
      "op": "math.mulDivRound",
      "args": [
        "$n.skaSolPos",
        {
          "int": "4"
        },
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "skaPitSum",
      "op": "math.add",
      "args": [
        "$n.skaACPos",
        "$n.skaSol"
      ]
    },
    {
      "id": "skaPit",
      "op": "round.clamp",
      "args": [
        "$n.skaPitSum"
      ],
      "step": 100,
      "rounding": "HALF_UP"
    },
    {
      "id": "skaPit32",
      "op": "logic.gt",
      "args": [
        "$n.skaRBase",
        "$p.skalaThresholdGr"
      ]
    },
    {
      "id": "skaNet1",
      "op": "math.sub",
      "args": [
        "$n.b2bRemAfterZus",
        "$n.skaAnnualHealth"
      ]
    },
    {
      "id": "skaAnnualNet",
      "op": "math.sub",
      "args": [
        "$n.skaNet1",
        "$n.skaPit"
      ]
    },
    {
      "id": "skaTotalBurden",
      "op": "agg.sum",
      "args": [
        "$n.b2bAnnualZusTotal",
        "$n.skaAnnualHealth",
        "$n.skaPit"
      ]
    },
    {
      "id": "b2bCompare",
      "op": "compare.cost",
      "args": [
        "$n.rycTotalBurden",
        "$n.linTotalBurden",
        "$n.skaTotalBurden"
      ],
      "planIds": [
        "ryczalt",
        "liniowy",
        "skala"
      ]
    },
    {
      "id": "isRyczalt",
      "op": "logic.eq",
      "args": [
        "$in.b2bForm",
        {
          "literal": "ryczalt"
        }
      ]
    },
    {
      "id": "isLiniowy",
      "op": "logic.eq",
      "args": [
        "$in.b2bForm",
        {
          "literal": "liniowy"
        }
      ]
    },
    {
      "id": "b2bAnnualHealthLS",
      "op": "logic.if",
      "args": [
        "$n.isLiniowy",
        "$n.linAnnualHealth",
        "$n.skaAnnualHealth"
      ]
    },
    {
      "id": "b2bAnnualHealth",
      "op": "logic.if",
      "args": [
        "$n.isRyczalt",
        "$n.rycAnnualHealth",
        "$n.b2bAnnualHealthLS"
      ]
    },
    {
      "id": "b2bAnnualPitLS",
      "op": "logic.if",
      "args": [
        "$n.isLiniowy",
        "$n.linAnnualPit",
        "$n.skaPit"
      ]
    },
    {
      "id": "b2bAnnualPit",
      "op": "logic.if",
      "args": [
        "$n.isRyczalt",
        "$n.rycAnnualPit",
        "$n.b2bAnnualPitLS"
      ]
    },
    {
      "id": "b2bAnnualNetLS",
      "op": "logic.if",
      "args": [
        "$n.isLiniowy",
        "$n.linAnnualNet",
        "$n.skaAnnualNet"
      ]
    },
    {
      "id": "b2bAnnualNet",
      "op": "logic.if",
      "args": [
        "$n.isRyczalt",
        "$n.rycAnnualNet",
        "$n.b2bAnnualNetLS"
      ]
    },
    {
      "id": "b2bTotalBurdenLS",
      "op": "logic.if",
      "args": [
        "$n.isLiniowy",
        "$n.linTotalBurden",
        "$n.skaTotalBurden"
      ]
    },
    {
      "id": "b2bTotalBurden",
      "op": "logic.if",
      "args": [
        "$n.isRyczalt",
        "$n.rycTotalBurden",
        "$n.b2bTotalBurdenLS"
      ]
    },
    {
      "id": "b2bHealthTier",
      "op": "logic.if",
      "args": [
        "$n.isRyczalt",
        "$n.rycHealthTier",
        {
          "literal": "none"
        }
      ]
    },
    {
      "id": "b2bPit32LS",
      "op": "logic.if",
      "args": [
        "$n.isLiniowy",
        {
          "literal": false
        },
        "$n.skaPit32"
      ]
    },
    {
      "id": "b2bPit32Crossed",
      "op": "logic.if",
      "args": [
        "$n.isRyczalt",
        {
          "literal": false
        },
        "$n.b2bPit32LS"
      ]
    },
    {
      "id": "uopMonthlyNet",
      "op": "math.divRound",
      "args": [
        "$n.uopAnnualNet",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "b2bMonthlyNet",
      "op": "math.divRound",
      "args": [
        "$n.b2bAnnualNet",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "annualDiffGr",
      "op": "math.sub",
      "args": [
        "$n.b2bAnnualNet",
        "$n.uopAnnualNet"
      ]
    },
    {
      "id": "monthlyDiffGr",
      "op": "math.sub",
      "args": [
        "$n.b2bMonthlyNet",
        "$n.uopMonthlyNet"
      ]
    },
    {
      "id": "uopSafeErCost",
      "op": "math.max",
      "args": [
        "$n.uopAnnualEmployerCost",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "uopWedgeNum",
      "op": "math.sub",
      "args": [
        "$n.uopAnnualEmployerCost",
        "$n.uopAnnualNet"
      ]
    },
    {
      "id": "uopBurdenPctX10",
      "op": "math.mulDivRound",
      "args": [
        "$n.uopWedgeNum",
        {
          "int": "1000"
        },
        "$n.uopSafeErCost"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "uopSafeAnnGross",
      "op": "math.max",
      "args": [
        "$n.uopAnnualGross",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "uopNetGrossX10",
      "op": "math.mulDivRound",
      "args": [
        "$n.uopAnnualNet",
        {
          "int": "1000"
        },
        "$n.uopSafeAnnGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "b2bSafeRev",
      "op": "math.max",
      "args": [
        "$n.b2bAnnualRevenue",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "b2bBurdenPctX10",
      "op": "math.mulDivRound",
      "args": [
        "$n.b2bTotalBurden",
        {
          "int": "1000"
        },
        "$n.b2bSafeRev"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rycBurdenPctX10",
      "op": "math.mulDivRound",
      "args": [
        "$n.rycTotalBurden",
        {
          "int": "1000"
        },
        "$n.b2bSafeRev"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "linBurdenPctX10",
      "op": "math.mulDivRound",
      "args": [
        "$n.linTotalBurden",
        {
          "int": "1000"
        },
        "$n.b2bSafeRev"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "skaBurdenPctX10",
      "op": "math.mulDivRound",
      "args": [
        "$n.skaTotalBurden",
        {
          "int": "1000"
        },
        "$n.b2bSafeRev"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "uopMonthlyEmpZus",
      "op": "math.divRound",
      "args": [
        "$n.uopAnnualEmpZus",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "uopMonthlyErZus",
      "op": "math.divRound",
      "args": [
        "$n.uopAnnualErZus",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "uopMonthlyHealth",
      "op": "math.divRound",
      "args": [
        "$n.uopAnnualHealth",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "uopMonthlyPit",
      "op": "math.divRound",
      "args": [
        "$n.uopPit",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "uopMonthlyPpkEmp",
      "op": "math.divRound",
      "args": [
        "$n.uopAnnualPpkEmp",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "b2bMonthlyRevenue",
      "op": "math.divRound",
      "args": [
        "$n.b2bAnnualRevenue",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "b2bMonthlyCosts",
      "op": "math.divRound",
      "args": [
        "$n.b2bAnnualCosts",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "b2bMonthlyZusTotal",
      "op": "math.divRound",
      "args": [
        "$n.b2bAnnualZusTotal",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "b2bMonthlyHealth",
      "op": "math.divRound",
      "args": [
        "$n.b2bAnnualHealth",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "b2bMonthlyPit",
      "op": "math.divRound",
      "args": [
        "$n.b2bAnnualPit",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "rycMonthlyNet",
      "op": "math.divRound",
      "args": [
        "$n.rycAnnualNet",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "linMonthlyNet",
      "op": "math.divRound",
      "args": [
        "$n.linAnnualNet",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "skaMonthlyNet",
      "op": "math.divRound",
      "args": [
        "$n.skaAnnualNet",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "isB2bWin",
      "op": "logic.gt",
      "args": [
        "$n.annualDiffGr",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isUopWin",
      "op": "logic.lt",
      "args": [
        "$n.annualDiffGr",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "winnerUoT",
      "op": "logic.if",
      "args": [
        "$n.isUopWin",
        {
          "literal": "uop"
        },
        {
          "literal": "tie"
        }
      ]
    },
    {
      "id": "winner",
      "op": "logic.if",
      "args": [
        "$n.isB2bWin",
        {
          "literal": "b2b"
        },
        "$n.winnerUoT"
      ]
    }
  ],
  "outputs": [
    {
      "id": "uopAnnualGross",
      "ref": "$n.uopAnnualGross",
      "type": "money"
    },
    {
      "id": "uopAnnualEmpZus",
      "ref": "$n.uopAnnualEmpZus",
      "type": "money"
    },
    {
      "id": "uopAnnualErZus",
      "ref": "$n.uopAnnualErZus",
      "type": "money"
    },
    {
      "id": "uopAnnualHealth",
      "ref": "$n.uopAnnualHealth",
      "type": "money"
    },
    {
      "id": "uopAnnualPit",
      "ref": "$n.uopPit",
      "type": "money"
    },
    {
      "id": "uopAnnualPpkEmp",
      "ref": "$n.uopAnnualPpkEmp",
      "type": "money"
    },
    {
      "id": "uopAnnualPpkEr",
      "ref": "$n.uopAnnualPpkEr",
      "type": "money"
    },
    {
      "id": "uopAnnualNet",
      "ref": "$n.uopAnnualNet",
      "type": "money"
    },
    {
      "id": "uopAnnualEmployerCost",
      "ref": "$n.uopAnnualEmployerCost",
      "type": "money"
    },
    {
      "id": "uopAnnualTaxBase",
      "ref": "$n.uopAnnualTaxBase",
      "type": "money"
    },
    {
      "id": "uopMonthlyEmpZus",
      "ref": "$n.uopMonthlyEmpZus",
      "type": "money"
    },
    {
      "id": "uopMonthlyErZus",
      "ref": "$n.uopMonthlyErZus",
      "type": "money"
    },
    {
      "id": "uopMonthlyHealth",
      "ref": "$n.uopMonthlyHealth",
      "type": "money"
    },
    {
      "id": "uopMonthlyPit",
      "ref": "$n.uopMonthlyPit",
      "type": "money"
    },
    {
      "id": "uopMonthlyPpkEmp",
      "ref": "$n.uopMonthlyPpkEmp",
      "type": "money"
    },
    {
      "id": "uopMonthlyNet",
      "ref": "$n.uopMonthlyNet",
      "type": "money"
    },
    {
      "id": "uopMonthlyEmployerCost",
      "ref": "$n.uopMonthlyEmployerCost",
      "type": "money"
    },
    {
      "id": "uopBurdenPctX10",
      "ref": "$n.uopBurdenPctX10",
      "type": "integer"
    },
    {
      "id": "uopNetGrossX10",
      "ref": "$n.uopNetGrossX10",
      "type": "integer"
    },
    {
      "id": "uopZusCapMonth",
      "ref": "$n.uopZusCapMonth",
      "type": "integer"
    },
    {
      "id": "uopPit32Crossed",
      "ref": "$n.uopPit32",
      "type": "boolean"
    },
    {
      "id": "b2bMonthlyInvoice",
      "ref": "$n.b2bMonthlyInvoice",
      "type": "money"
    },
    {
      "id": "b2bNominalAnnualRev",
      "ref": "$n.b2bNominalAnnualRev",
      "type": "money"
    },
    {
      "id": "b2bAnnualRevenue",
      "ref": "$n.b2bAnnualRevenue",
      "type": "money"
    },
    {
      "id": "b2bAnnualCosts",
      "ref": "$n.b2bAnnualCosts",
      "type": "money"
    },
    {
      "id": "b2bAnnualZusSpoleczne",
      "ref": "$n.b2bAnnualZusSpoleczne",
      "type": "money"
    },
    {
      "id": "b2bAnnualFp",
      "ref": "$n.b2bAnnualFp",
      "type": "money"
    },
    {
      "id": "b2bAnnualZusTotal",
      "ref": "$n.b2bAnnualZusTotal",
      "type": "money"
    },
    {
      "id": "b2bAnnualHealth",
      "ref": "$n.b2bAnnualHealth",
      "type": "money"
    },
    {
      "id": "b2bAnnualPit",
      "ref": "$n.b2bAnnualPit",
      "type": "money"
    },
    {
      "id": "b2bAnnualNet",
      "ref": "$n.b2bAnnualNet",
      "type": "money"
    },
    {
      "id": "b2bMonthlyRevenue",
      "ref": "$n.b2bMonthlyRevenue",
      "type": "money"
    },
    {
      "id": "b2bMonthlyCosts",
      "ref": "$n.b2bMonthlyCosts",
      "type": "money"
    },
    {
      "id": "b2bMonthlyZusTotal",
      "ref": "$n.b2bMonthlyZusTotal",
      "type": "money"
    },
    {
      "id": "b2bMonthlyHealth",
      "ref": "$n.b2bMonthlyHealth",
      "type": "money"
    },
    {
      "id": "b2bMonthlyPit",
      "ref": "$n.b2bMonthlyPit",
      "type": "money"
    },
    {
      "id": "b2bMonthlyNet",
      "ref": "$n.b2bMonthlyNet",
      "type": "money"
    },
    {
      "id": "b2bBurdenPctX10",
      "ref": "$n.b2bBurdenPctX10",
      "type": "integer"
    },
    {
      "id": "b2bHealthTier",
      "ref": "$n.b2bHealthTier",
      "type": "text"
    },
    {
      "id": "b2bPit32Crossed",
      "ref": "$n.b2bPit32Crossed",
      "type": "boolean"
    },
    {
      "id": "rycAnnualHealth",
      "ref": "$n.rycAnnualHealth",
      "type": "money"
    },
    {
      "id": "rycAnnualPit",
      "ref": "$n.rycAnnualPit",
      "type": "money"
    },
    {
      "id": "rycAnnualNet",
      "ref": "$n.rycAnnualNet",
      "type": "money"
    },
    {
      "id": "rycMonthlyNet",
      "ref": "$n.rycMonthlyNet",
      "type": "money"
    },
    {
      "id": "rycHealthTier",
      "ref": "$n.rycHealthTier",
      "type": "text"
    },
    {
      "id": "rycTotalBurden",
      "ref": "$n.rycTotalBurden",
      "type": "money"
    },
    {
      "id": "rycBurdenPctX10",
      "ref": "$n.rycBurdenPctX10",
      "type": "integer"
    },
    {
      "id": "linAnnualHealth",
      "ref": "$n.linAnnualHealth",
      "type": "money"
    },
    {
      "id": "linAnnualPit",
      "ref": "$n.linAnnualPit",
      "type": "money"
    },
    {
      "id": "linAnnualNet",
      "ref": "$n.linAnnualNet",
      "type": "money"
    },
    {
      "id": "linMonthlyNet",
      "ref": "$n.linMonthlyNet",
      "type": "money"
    },
    {
      "id": "linTotalBurden",
      "ref": "$n.linTotalBurden",
      "type": "money"
    },
    {
      "id": "linBurdenPctX10",
      "ref": "$n.linBurdenPctX10",
      "type": "integer"
    },
    {
      "id": "skaAnnualHealth",
      "ref": "$n.skaAnnualHealth",
      "type": "money"
    },
    {
      "id": "skaAnnualPit",
      "ref": "$n.skaPit",
      "type": "money"
    },
    {
      "id": "skaAnnualNet",
      "ref": "$n.skaAnnualNet",
      "type": "money"
    },
    {
      "id": "skaMonthlyNet",
      "ref": "$n.skaMonthlyNet",
      "type": "money"
    },
    {
      "id": "skaPit32Crossed",
      "ref": "$n.skaPit32",
      "type": "boolean"
    },
    {
      "id": "skaTotalBurden",
      "ref": "$n.skaTotalBurden",
      "type": "money"
    },
    {
      "id": "skaBurdenPctX10",
      "ref": "$n.skaBurdenPctX10",
      "type": "integer"
    },
    {
      "id": "b2bCompare",
      "ref": "$n.b2bCompare",
      "type": "comparison"
    },
    {
      "id": "annualDiffGr",
      "ref": "$n.annualDiffGr",
      "type": "money"
    },
    {
      "id": "monthlyDiffGr",
      "ref": "$n.monthlyDiffGr",
      "type": "money"
    },
    {
      "id": "winner",
      "ref": "$n.winner",
      "type": "text"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "uopMonthlyNet",
          "b2bMonthlyNet"
        ]
      },
      {
        "type": "compare"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "inputs",
      "results"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "allowlist",
    "shareFields": [
      "monthlyGross",
      "b2bCosts",
      "compareMode",
      "uopKup",
      "b2bForm",
      "ryczaltRate",
      "b2bZusTier",
      "b2bChorobowe",
      "uopPpk",
      "uopPit0",
      "uopKup50Pct",
      "b2bVacationDays"
    ],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "PL-UOP-2026-12000-FULL-YEAR",
      "PL-B2B-LINEAR-2026-200K-UNDER-CAP",
      "PL-B2B-LINEAR-2026-400K-CAPPED",
      "PL-B2B-RYCZALT-2026-240K-TIER2",
      "PL-B2B-SCALE-VS-LINEAR-100K",
      "PL-UOP-2026-30X-CAP-30K",
      "PL-2025-MIN-HEALTH-FLOOR",
      "PL-ZERO-INCOME-CONSERVATION"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "comparison",
      "field"
    ],
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
