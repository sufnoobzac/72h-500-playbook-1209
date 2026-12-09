import fs from "node:fs";
import path from "node:path";

const ENTRY_FILENAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";

const ENTRY_TEXT = `Solo dev, $0, AI coding assistant, 72h: first $500 paid on completion.

1 (H0-24) Maps + email to estate firms on EstateSales.net; Misc lot titles miss catalog search. AI lists 25 leads; send 25 pitches at $280 Stripe after 3 OK samples. Script: "Hi [Name], your [date] EstateSales.net sale labels lots Misc so search skips them. 30 searchable lines in 8h for $280 after you OK 3 samples. Send 3 photo links."

2 (H24-48) Gmail to 6 replies; coordinators want proof before pay. AI writes 3 samples; $280 Stripe buys 27 lines. Script: "3 samples attached. Pay $280 at [Stripe link] for 27 lines in 8h."

3 (H48-72) Gmail to 2 payers with upload deadline. AI sends CSV+txt, 30 lines, 80-char titles, 400-char descriptions, $280 per job. Script: "CSV and txt with 30 EstateSales.net lines attached. Reply DONE when posted."

25 leads, 25 pitches, 6 replies, 4 samples, 2 drop, 2 pay $280, 2 deliver; $543 net after $17 Stripe on $560 gross by H72. $0 Gmail Stripe Cursor. First: send 5 step-1 pitches.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
const entryPath = path.join(outputDir, ENTRY_FILENAME);

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY_TEXT, { encoding: "utf8" });