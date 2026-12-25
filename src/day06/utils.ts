import { readFileSync } from "node:fs";

export function getInput(fileName: string): string[][] {
  const input = readFileSync(new URL(`./${fileName}.txt`, import.meta.url), "utf8").trim();
  return input.split(/\r?\n/).map(line => line.split(""))
}

