import fs from "node:fs";
import path from "node:path";

const ENTRY_FILENAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";

const ENTRY_TEXT = `Solo dev, $0, AI coding assistant, 72h: first $500 paid on completion.

S1 (H0-8) Google Maps. Buyer: estate liquidators on Facebook Marketplace; pain: "misc" posts get no bids. Deliverable: AI fills 30-lead sheet. Price $0. Script: "estate sale company" 25mi.

S2 (H8-20) Facebook Page msg plus site email. Same buyer. Deliverable: AI writes 18 lots (60-char title, 280-char body) from photos. Price $275 Stripe when all 18 ship. Script: "Hi [Name], 18 Marketplace lots from your photos in 10h for $275 when delivered. Send 2 photos for 2 free samples."

S3 (H20-44) Same threads. Deliverable: AI drafts 2 samples then 16 lots after pay. Price $275 on completion. Script: "Samples below. Stripe [link] for full 18 in 10h."

S4 (H44-72) Email. Deliverable: CSV plus paste file. Price collected. Script: "18 lots attached." Funnel: 35 S2 sends, 5 reply, 2 pay $275, 1 ghost. Math: 2x275=550 minus $17 Stripe = 533 net by H72. Start $0 Gmail Stripe Cursor. First action: 5 S2 scripts today.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
const entryPath = path.join(outputDir, ENTRY_FILENAME);

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY_TEXT, { encoding: "utf8" });