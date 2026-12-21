import { readFileSync } from "node:fs";

const input = readFileSync(
  new URL("./input.txt", import.meta.url),
  "utf8"
).trim();

const numbers = input.trim().split(/\r?\n/).map(Number);

function part1() {
  const counts = new Map<number, number>();

  numbers.forEach(num => {
    counts.set(num, (counts.get(num) ?? 0) + 1);
  })

  const commonNums = [[0, 0], [0, 0], [0, 0]]; // array of [id, count]

  for (const [key, value] of counts) {
    console.log(`id: ${key}; count: ${value}`);
    if (value > commonNums[0][1]) {
      const oldFirst = commonNums[0];
      const oldSecond = commonNums[1];
      commonNums[1] = oldFirst;
      commonNums[2] = oldSecond;
      commonNums[0] = [key, value];
    } else if (value > commonNums[1][1]) {
      const oldSecond = commonNums[1];
      commonNums[2] = oldSecond;
      commonNums[1] = [key, value];
    } else if (value > commonNums[2][1]) {
      commonNums[2] = [key, value];
    }
  }

  console.log("Id counts: " + commonNums[0]);
  console.log("Id counts: " + commonNums[1]);
  console.log("Id counts: " + commonNums[2]);

  return commonNums;
}

const commonNums = part1();
console.log(`part 1 ans: ${commonNums[0][0] * commonNums[1][0] * commonNums[2][0]}`);

function part2(commonNums: number[][]) {
  const counts = new Map<number, number>();

  numbers.forEach(num => {
    counts.set(num, (counts.get(num) ?? 0) + 1);
  })

  const minNums = commonNums; // array of [id, count]

  for (const [key, value] of counts) {
    console.log(`id: ${key}; count: ${value}`);
    if (value > 0 && value < commonNums[0][1]) {
      const oldFirst = commonNums[0];
      const oldSecond = commonNums[1];
      commonNums[1] = oldFirst;
      commonNums[2] = oldSecond;
      commonNums[0] = [key, value];
    } else if (value > 0 && value < commonNums[1][1]) {
      const oldSecond = commonNums[1];
      commonNums[2] = oldSecond;
      commonNums[1] = [key, value];
    } else if (value > 0 && value < commonNums[2][1]) {
      commonNums[2] = [key, value];
    }
  }

  console.log("Id counts: " + minNums[0]);
  console.log("Id counts: " + minNums[1]);
  console.log("Id counts: " + minNums[2]);

  return commonNums[0][0] * commonNums[1][0] * commonNums[2][0];
}

console.log(part2(commonNums));
