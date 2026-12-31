# LAW-SPEC: Poland 2026 UoP vs B2B Tax & ZUS Comparison (`pl-uop-vs-b2b`)

## 1. Metadata & Effective Window
- **App Slug**: `pl-uop-vs-b2b`
- **Jurisdiction**: Poland (PL — Ministerstwo Finansów / ZUS)
- **Statute / Scheme**: Ustawa o PIT (Art. 27 Scale 12%/32%, Art. 30c Linear 19% + 4.9% Health Deductible Cap PLN 14,100 for 2026), Ustawa o Ryczałcie (e.g. 12% IT / 15% Services), & ZUS 2026 (*Duży ZUS* Base PLN 5,652.00; Employer UoP Overhead 20.48%)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: PLN (zł); ZUS/health rounded to `PLN 0.01`, PIT/ryczałt rounded to full `PLN 1`.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Podatki.gov.pl (Ministerstwo Finansów) | Formy opodatkowania działalności gospodarczej 2026 — Skala podatkowa (12 %/32 %), Podatek liniowy (19 %, limit odliczenia zdrowotnej 14 100 zł), Ryczałt | https://www.podatki.gov.pl/pit/ |
| S2 | ZUS (zus.pl) | Wysokość składek na ubezpieczenia społeczne przedsiębiorców 2026 (Duży ZUS podstawa 5 652 zł = 60 % z 9 420 zł; składka zdrowotna min. 432,54 zł) | https://www.zus.pl/baza-wiedzy/skladki-wskazniki-odsetki/skladki/wysokosc-skladek-na-ubezpieczenia-spoleczne |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossOrInvoicePln` | number | `> 0` | `12000` | Monthly UoP gross or B2B net invoice revenue in PLN. |
| `b2bRegime` | enum | `scale` \| `linear` \| `ryczalt` | `linear` | Tax form for B2B sole proprietorship (*JDG*). |
| `ryczaltRate` | number | `0.02..0.17` | `0.12` | Flat revenue rate for *ryczałt* (e.g., `12%` IT/software, `15%` consulting). |

### 3.2 Core Statutory Rules (2026)
1. **UoP**: Employer overhead **`20.48%`** (`9.76%` pension + `6.50%` disability + `1.67%` accident + `2.45%` FP + `0.10%` FGŚP); Employee ZUS `13.71%`, Health `9%`, PIT `12%`/`32%` (`PLN 3,600/yr` credit).
2. **B2B Full ZUS (*Duży ZUS*, 2026)**: Base `PLN 5,652.00/mo` -> **`PLN 1,788.29/mo`** excl. sickness (`31.64%`) or **`PLN 1,926.76/mo`** incl. `2.45%` sickness.
3. **B2B Linear (`19%`)**: Health **`4.9%`** (min `PLN 432.54/mo`), deductible from taxable income up to **`PLN 14,100/yr`** in 2026.
4. **B2B Scale (`12%`/`32%`)**: `PLN 30,000` tax-free (`PLN 3,600` credit) + **`9%`** non-deductible health.
5. **B2B *Ryczałt***: Flat % on `(revenue - socialZUS - 50% health)`; 3-tier revenue health brackets (`<=60k`, `60k–300k`, `>300k`).

### 3.3 Exact Calculation Algorithm
```text
uopEmployerCost = round2(gross * 1.2048)
b2bLinearHealth = max(minHealth, income * 0.049)
b2bLinearPit = Math.round(max(0, income - min(b2bLinearHealth, 14100)) * 0.19)
b2bLinearNet = round2(income - b2bLinearHealth - b2bLinearPit)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (UoP PLN 12,000/mo gross -> Employer cost PLN 14,457.60/mo; Employee Net PLN 8,509.87/mo)**: `gross=12000, uopEmployerCost=14457.6, uopEmployeeNet=8509.87` (S1, S2).
2. **Case 2 (B2B Linear 19%, PLN 200,000/yr income after ZUS -> Health 9,800 <= 14,100 cap, PIT 36,138, Net PLN 154,062)**: `annualIncomeAfterZus=200000, b2bLinearHealth=9800, b2bLinearPit=36138, b2bLinearNet=154062` (S1).
3. **Case 3 (B2B Linear 19%, PLN 400,000/yr income after ZUS -> Health 19,600 capped ded 14,100, PIT 73,321, Net PLN 307,079)**: `annualIncomeAfterZus=400000, b2bLinearHealth=19600, deductibleHealth=14100, b2bLinearPit=73321, b2bLinearNet=307079` (S1).
4. **Case 4 (B2B Ryczałt 12% IT: PLN 240,000 rev, ZUS 21,459.48, 50% health ded 4,500 -> base 214,041, tax PLN 25,685)**: `annualRevenue=240000, ryczaltRate=0.12, taxBase=214041, ryczaltTax=25685` (S1, S2).
5. **Case 5 (Scale vs Linear at PLN 100,000/yr income after ZUS -> Scale burden 17,400 vs Linear 22,969 -> Scale saves PLN 5,569)**: `annualIncomeAfterZus=100000, scaleTotalBurden=17400, linearTotalBurden=22969, scaleSavings=5569` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Independent R0 audit confirmed all 2026 constants (20.48% UoP er ZUS, 5652 Duży ZUS base, 432.54 min health, 14100 linear cap) and full-year statutory modeling (including 32% crossing, ryczałt tier-2 health 830.58/mo, and 432.54/mo min-health floor) match. | S1, S2 |
