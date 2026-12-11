// Draft 1: a kind note about "painful tuition" and learning from the loss.
// Critique: tuition is a cliche, and the advice stacked up (slow down,
// check twice, write it down) instead of landing as one lesson.
// Revision 1: gave the shame a specific, lived detail (checking a price
// in a bathroom) and cut the advice to one earned lesson: do not try to
// win it back tonight, because that is how a first loss gets a second.
// Critique: the close reassured, but generically; the friend needed to
// hear their worth to the writer had not changed.
// Revision 2: ended on trust ("still the person I trust") and a concrete
// next step taken together, so the letter leaves them steadier, not fixed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Hey,

I know that hollow feeling — refreshing your wallet, hoping the number will change, telling everyone you're fine. I once checked a price in a bathroom so nobody would see my face. You're not foolish for hurting; you cared, and it went wrong fast.

Please don't try to win it back tonight. That's how my first loss earned a second, bigger one. Close the app. Eat something. Sleep. Protect your clear head first; the market can wait. Tomorrow, when your hands are steady, we'll write down what rushed you and what you'll check next time.

This mistake is a page, not your whole story. You're still the person I trust. Smaller, slower next time — and I'm here.

— Me`;

const count = [...text].length;
if (count < 1 || count > 700 || text.trim().length === 0) {
  throw new Error(`entry must be 1-700 non-blank characters, got ${count}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${count} characters to ${join(outDir, "entry.txt")}`);
