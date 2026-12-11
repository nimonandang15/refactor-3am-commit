import { mkdirSync, writeFileSync } from "node:fs";

const commitMessage =
  "refactor: auth + billing now share isProbablyFine(), DO_NOT_TOUCH_2019.yml is deleted, and prod's fallback is planA now, so sleep tight.";

const characterCount = [...commitMessage].length;
const wordCount = commitMessage.trim().split(/\s+/).length;

if (!commitMessage.trim() || characterCount > 160 || commitMessage.includes("\n")) {
  throw new Error(`Entry must be 1-160 characters; got ${characterCount}.`);
}

if (wordCount > 25) {
  throw new Error(`Entry must stay within 25 words; got ${wordCount}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", commitMessage, "utf8");
console.log(`${characterCount} characters, ${wordCount} words`);
console.log(commitMessage);
