import { readFileSync } from "node:fs";
import { fail, find_distance, rearrange_program } from "./utils.ts";

const input = readFileSync(
  new URL("./input.txt", import.meta.url),
  "utf8"
).trim();

function part1(input: string) {
  const waypoints = new Map<string, number>([
    ['r', 0],
    ['o', 1],
    ['y', 2],
    ['g', 3],
    ['b', 4],
    ['v', 5]
  ]);
  const num_waypoints = waypoints.size;

  let start_idx = 0;
  let total_distance = 0;
  // console.log(input);
  for (let i = 0; i < input.length; i++) {
    const next_idx = waypoints.get(input[i]) ?? fail("error couldn't find waypoint");
    // console.log(`start idx ${start_idx}: next idx ${next_idx}`);
    const distance = find_distance(start_idx, next_idx, num_waypoints);
    // console.log(`${input[i]}: ${distance}\n`);
    total_distance += distance;
    start_idx = next_idx;
  };

  console.log(total_distance);
}

// part1(input);

function part2(input: string) {
  const newProgram = rearrange_program(input);
  console.log(newProgram);

  part1(newProgram);
}

part2(input);

// 5831 too low
// 4186