import { getInput, createMap, removePerimeter } from "./utils.ts";

const input = getInput('input');

function part1() {
  let map = createMap(input);
  console.log(map);

  while (map.size > 1) {
    map = removePerimeter(map);
    // console.log(map);
  }

  console.log(map);
}


function part2(){
  // todo
}

part1();
// console.log(`Part 2: ${part2()}`);