// helper functions for day 2

export function fail(message: string): never {
  throw new Error(message);
}

export function find_distance(start_idx: number, end_idx: number, total_length: number): number {
  // count distance between waypoints
  // keep looping back to start of waypoints

  if (start_idx < end_idx) {
    return end_idx - start_idx;
  }

  return total_length - start_idx + end_idx;
}

export function rearrange_program(program: string): string {
  // rearrange program so that it has the order of
  // all r's > all o's > all y's > all g's > all b's > all v's
  // 
  // 1. create a map of colour: occurences
  // 2. use map to make a new string input
  const programMap = new Map<string, number>();
  for (let i = 0; i < program.length; i++) {
    programMap.set(program[i], (programMap.get(program[i]) ?? 0) + 1);
  }

  const rColours = "r".repeat(programMap.get("r") ?? 0);
  const oColours = "o".repeat(programMap.get("o") ?? 0);
  const yColours = "y".repeat(programMap.get("y") ?? 0);
  const gColours = "g".repeat(programMap.get("g") ?? 0);
  const bColours = "b".repeat(programMap.get("b") ?? 0);
  const vColours = "v".repeat(programMap.get("v") ?? 0);


  return rColours + vColours + bColours + gColours + yColours + oColours;
}