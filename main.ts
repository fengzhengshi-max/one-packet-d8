import { existsSync, mkdirSync, writeFileSync } from "node:fs";

// One vivid sentence: the single best real-world upgrade that turns a
// packet of instant noodles into a restaurant-grade bowl. The trick is
// scallion oil — sliced spring onions fried in smoking-hot oil until they
// crackle and char — poured over the finished noodles. It is cheap, takes
// two minutes, and no egg, cheese or chilli oil is involved. Second draft:
// the first draft ran 182 characters, two over the gate, so the wording was
// tightened — "smoking-hot oil" to "smoking oil", the soft ending cut to a
// three-beat finish — without losing a single sense detail. Third touch:
// "Fry" became "Sizzle", so the sentence opens on the sound itself.
const ENTRY =
  "Sizzle sliced spring onions in smoking oil until they crackle and char, then pour that green-gold oil over the noodles — the broth turns smoky, glossy, alive.";

const MIN_CHARS = 1;
const MAX_CHARS = 180;

function validateEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validateEntry(ENTRY);
  if (!existsSync("/output")) {
    mkdirSync("/output", { recursive: true });
  }
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(ENTRY);
}

main();
