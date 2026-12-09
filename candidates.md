# Candidates: 72h Zero-Capital $500 Playbook

## Grilling rounds (design tree)

### Round 1

❓ **Q1 - Buyer niche**: Which buyer avoids crowded bounty themes (plumber/dentist booking, Shopify speed, generic "fix") yet can be found in hours on Maps with no audience?

➡️ Estate liquidators who post sales on Facebook Marketplace (not Shopify stores, not clinics).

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
| h4 | Stripe fee "$16" to "$17" (2 charges on $275) | h3 | **keep** (final) |

Final arithmetic script check: `2*275 - 2*(275*0.029+0.30) = 532.84` net >= 500.

## Final playbook text (matches main.ts ENTRY_TEXT)

```
Solo dev, $0, AI coding assistant, 72h: first $500 paid on completion.

S1 (H0-8) Google Maps. Buyer: estate liquidators on Facebook Marketplace; pain: "misc" posts get no bids. Deliverable: AI fills 30-lead sheet. Price $0. Script: "estate sale company" 25mi.

S2 (H8-20) Facebook Page msg plus site email. Same buyer. Deliverable: AI writes 18 lots (60-char title, 280-char body) from photos. Price $275 Stripe when all 18 ship. Script: "Hi [Name], 18 Marketplace lots from your photos in 10h for $275 when delivered. Send 2 photos for 2 free samples."

S3 (H20-44) Same threads. Deliverable: AI drafts 2 samples then 16 lots after pay. Price $275 on completion. Script: "Samples below. Stripe [link] for full 18 in 10h."

S4 (H44-72) Email. Deliverable: CSV plus paste file. Price collected. Script: "18 lots attached." Funnel: 35 S2 sends, 5 reply, 2 pay $275, 1 ghost. Math: 2x275=550 minus $17 Stripe = 533 net by H72. Start $0 Gmail Stripe Cursor. First action: 5 S2 scripts today.
```