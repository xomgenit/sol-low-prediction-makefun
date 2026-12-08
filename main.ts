// One-line call: SOL's lowest price over the next 24 hours.
// Read of the tape at entry time: SOL near $59.87, 24h low $58.68,
// down about 18% on the week, with Dec 6's low sitting at $56.49.
import { mkdirSync, writeFileSync } from "node:fs";

const callPrice = "SOL's 24h low will be $55.47:";
const floorBreak = "the $58.68 floor gives way,";
const sweepLine = "Dec 6's $56.49 low gets swept,";
const flushReason = "and a -18% week forces one final flush.";

const entryLine = [callPrice, floorBreak, sweepLine, flushReason].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine, { mode: 0o644 });
console.log(entryLine);
console.log(`chars=${entryLine.length}`);
