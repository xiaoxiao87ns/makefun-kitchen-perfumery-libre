import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

// v2 final: every ingredient in weighable grams (min 0.05 g), top/heart/base
// explicit, real mixing order, 14-day maceration, patch test.
// Gram check: top 0.65 + heart 0.60 + base 0.65 + alcohol 6.60 = 8.50 g.
const entry = `Kitchen Perfumery: Libre-Inspired (original, not proprietary)
10 ml bottle, 8.50 g total; weigh to 0.01 g.
Top: lavender oil 0.20 g, mandarin oil 0.25 g, blackcurrant bud absolute 0.05 g, petitgrain oil 0.15 g.
Heart: lavender oil 0.25 g, orange blossom absolute 0.20 g, jasmine absolute 0.15 g.
Base: ambrette musk accord 0.20 g, vanilla absolute 0.15 g, cedarwood oil 0.20 g, ambroxan ambergris-style accord 0.10 g.
Perfumer's alcohol 6.60 g.
1. In a clean vial add base, then heart, then top; swirl 30 sec.
2. Add alcohol slowly, cap, shake 1 min.
3. Macerate 14 days dark; shake daily for 7 days, then rest.
Patch test inside wrist or behind ear; wait 24 h. If it stings, itches, or reddens, wash off and stop.
Spray once on pulse points; not on broken skin.
`;

if (entry.trim().length === 0 || entry.length > 800) {
  throw new Error(`entry.txt must be 1-800 characters, got ${entry.length}`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry.txt (${entry.length} characters) to ${outDir}`);
