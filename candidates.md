# Candidates: 72h Zero-Capital $500 Playbook

## Grilling rounds (design tree)

### Round 1

❓ **Q1 - Buyer niche**: Which buyer avoids crowded bounty themes (plumber/dentist booking, Shopify speed, generic "fix") yet can be found in hours on Maps with no audience?

➡️ Estate liquidators who publish photo catalogs on EstateSales.net (not Shopify stores, not clinics).

---

❓ **Q2 - Payment timing**: Full pay on delivery only, or sample then pay link?

➡️ Two free sample lots, then Stripe for full 18 lots before final delivery; all cash lands by H72.

---

❓ **Q3 - Price and job count for $500 net in 72h?**

➡️ $275 per batch, close 2 paying buyers, model 1 ghost; 2x275=550 minus ~$17 Stripe fees = $533+ net.

---

❓ **Q4 - Platform and script shape per step?**

➡️ Four steps (find, pitch, close, deliver); each step names platform, buyer, pain, deliverable, price, and a quoted script (Maps query counts as submission script for S1).

---

❓ **Q5 - Halal check?**

➡️ Legitimate copy service for estate sellers; no alcohol (estate contents may include wine but service is neutral B2B copy), no riba/crypto/gambling.

### Round 2

❓ **Q6 - Estate lots vs MLS captions vs insurance quote form for C2 specificity?**

➡️ Estate lots win vs insurance on checkable limits (60/280 chars); MLS is strong but more common in prior bounties; estate wins differentiation.

---

❓ **Q7 - AI coding assistant role visible in text?**

➡️ Name AI for lead sheet, lot drafts, and CSV export; keeps subject "$0 + AI assistant" explicit.

---

## Candidate drafts (survivors under 1000 chars, halal)

| # | Idea (one line) | Chars | Bytes | C1 | C2 | C3 | C4 | C5 | Quoted scripts all steps | Arithmetic |
|---|-----------------|------:|------:|----|----|----|----|-----|--------------------------|------------|
| 1 | Estate Marketplace lot packs | 988 | 988 | strong | strong | strong | strong | strong | yes | 534 net H72 |
| 2 | MLS photo/remark packs | 749 | 749 | strong | strong | strong | adequate | strong | yes | 544 net H72 |
| 3 | P&C insurance quote form | 784 | 784 | strong | strong | strong | adequate | strong | yes | 563 net H72 |
| 4 | Mobile notary fee page | 635 | 635 | adequate | adequate | strong | adequate | strong | yes | 505 net H72 |
| 5 | Pet groomer price table page | 616 | 616 | adequate | weaker | strong | adequate | strong | partial | 508 net H72 |
| 6 | Tax prep W-2 upload page | 527 | 527 | adequate | weaker | strong | weaker | strong | partial | 553 net H72 |
| 7 | Commercial cleaning proposal DOCX | 527 | 527 | adequate | weaker | strong | adequate | strong | partial | 524 net H72 |

Dropped: pet/tax/cleaning over-trimmed scripts on S1/S4; notary weak C2 on buyer pain in every step.

## Pairwise verdicts (judge order C1..C5)

| A | B | First differing criterion | Verdict | Margin | Reason |
|---|---|---------------------------|---------|--------|--------|
| 1 Estate | 2 MLS | C2 (differentiation) | A | 2 | Same step shape; estate buyer less common in field titles. |
| 1 Estate | 3 Insurance | C4 | A | 2 | Insurance needs WP access; estate deliverable followable with photos only. |
| 1 Estate | 4 Notary | C2 | A | 3 | Notary S1 script weaker; estate quotes ready to send on FB. |
| 2 MLS | 3 Insurance | C2 | A | 2 | MLS scripts cite deliverable caps; insurance mockup step vaguer. |
| 1 Estate | 6 Tax | C2 | A | 4 | Tax candidate missing full scripts on early steps. |
| 2 MLS | 1 Estate | C2 | B | 2 | Rematch after hill-climb: estate still wins on niche. |

**Winner after bracket: #1 Estate Marketplace lot packs.**

## Improvement log (hill-climb)

| id | change | vs current best | keep? |
|----|--------|-----------------|-------|
| h1 | Expand to 1600 chars with long scripts | #1 | revert (over gate) |
| h2 | Compress to 685 chars v4 | #1 long | revert (lost AI role) |
| h3 | Add AI duties + funnel line (988 chars) | prior | **keep** |
| h4 | Stripe fee "$16" to "$17" (2 charges on $275) | h3 | keep |
| h5 | Reviewer pass: EstateSales.net pain, merge find+outreach, funnel chain, plain steps | h4 | keep |
| h6 | Pay on completion: GO after samples, Stripe on delivery of all 30 lines | h5 | **keep** (final) |

Final arithmetic: `560 - 2*(280*0.029+0.30) = 543.16` net >= 500.

## Reviewer revision pairwise (old h4 vs new h5)

| Criterion | Old | New | Verdict |
|-----------|-----|-----|---------|
| C2 | S1 Price $0, search-only script | Every step has $280 and sendable quote | **New** |
| C3 | 30 leads vs 35 sends; vague ghost | 25>25>6>4>1 ghost after sample>2 pay | **New** |
| C4/C5 | Cramped S-labels, thin S4 script | Numbered hours, catalog-search pain | **New** |

**Keep h6** for `main.ts`.

## Final playbook text (matches main.ts ENTRY_TEXT)

```
Solo dev, $0, AI coding assistant, 72h: first $500 paid on completion.

1 (H0-24) Maps+email, EstateSales.net firms; Misc titles miss search. AI lists 25 leads; 25 pitches, $280 on completion. Script: "Hi [Name], your [date] EstateSales.net sale labels lots Misc so search skips them. I deliver 30 lines in 8h for $280 on Stripe when you receive all 30. Send 3 photo links for 3 free samples."
2 (H24-48) Gmail 6 replies. AI sends 3 samples; $280 on completion. Script: "3 sample lines attached (3 of 30). Reply GO with your photo list; I deliver all 30 lines in 8h; you pay $280 on Stripe only on receipt."
3 (H48-72) Gmail, 2 GO. AI sends CSV+txt, 30 lines, 80-char titles, 400-char descriptions; $280 on receipt. Script: "All 30 EstateSales.net lines are in the CSV and txt. Pay $280 at [Stripe link] on receipt. Reply DONE when uploaded."
25 leads, 25 pitches, 6 replies, 4 samples, 2 drop, 2 deliver+pay $280 on receipt; $543 net after $17 Stripe on $560 by H72. First: 5 pitches.
```

**Chars:** 997 (ASCII, no trailing newline). **Funnel:** 4 samples, 2 drop, 2 deliver+pay $280 on receipt. **Math:** $543 net unchanged.