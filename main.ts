import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const result = text.replace(/[^\n]+/g, (line) =>
  Array.from(line).reverse().join("")
);
writeFileSync(
  "/output/" + name.replace(/\.in$/, ".out"),
  text && !text.endsWith("\n") ? result + "\n" : result
);
