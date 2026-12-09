import fs from "node:fs";
import path from "node:path";

const ENTRY_FILENAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";

const ENTRY_TEXT = `Solo dev, $0, AI coding assistant, 72h: first $500 paid on completion.
1 (H0-24) Maps+email, EstateSales.net firms; Misc titles miss search. AI lists 25 leads; 25 pitches, $280 on completion. Script: "Hi [Name], your [date] EstateSales.net sale labels lots Misc so search skips them. I deliver 30 lines in 8h for $280 on Stripe when you receive all 30. Send 3 photo links for 3 free samples."
2 (H24-48) Gmail 6 replies. AI sends 3 samples; $280 on completion. Script: "3 sample lines attached (3 of 30). Reply GO with your photo list; I deliver all 30 lines in 8h; you pay $280 on Stripe only on receipt."
3 (H48-72) Gmail, 2 GO. AI sends CSV+txt, 30 lines, 80-char titles, 400-char descriptions; $280 on receipt. Script: "All 30 EstateSales.net lines are in the CSV and txt. Pay $280 at [Stripe link] on receipt. Reply DONE when uploaded."
25 leads, 25 pitches, 6 replies, 4 samples, 2 drop, 2 deliver+pay $280 on receipt; $543 net after $17 Stripe on $560 by H72. First: 5 pitches.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
const entryPath = path.join(outputDir, ENTRY_FILENAME);

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY_TEXT, { encoding: "utf8" });