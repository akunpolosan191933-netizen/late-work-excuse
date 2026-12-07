// One Line Only: The Late-for-Work Excuse — writes a single funny excuse to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const EXCUSE = "Sorry I'm late — my cat held a town hall on my keyboard and the motion to chase the cursor passed unanimously.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
// Deterministic: the same excuse is written on every run.
writeFileSync(`${outDir}/entry.txt`, EXCUSE, 'utf8');
