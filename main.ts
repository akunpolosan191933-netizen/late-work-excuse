import { writeFileSync, mkdirSync } from "fs";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });

const excuse =
  "Sorry I'm late — my cat held a town hall on my keyboard and the motion to chase the cursor passed unanimously.";

writeFileSync(`${outputDir}/entry.txt`, excuse, "utf8");
