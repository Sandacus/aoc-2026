import { getInput, findTrees, findSquares, Coordinate, findRotatedSquares} from "./utils.ts";

const forestArr = getInput("input");
// find the trees
const treeLocations = findTrees(forestArr);
const forestSize = forestArr.length;
// console.log(`Forest size: ${forestSize}`);

function part1(): number {
  // count tree squares
  let totalSquares = 0;

  treeLocations.forEach(tree => {
    totalSquares += findSquares(tree, treeLocations, forestSize);
  });
  
  return totalSquares;
}


function part2(): number {
  const totalFlatSquares = part1();
  const totalRotatedSquares = findRotatedSquares(treeLocations, forestSize);
  
  return totalFlatSquares + totalRotatedSquares;
}

console.log(`Part 1 total squares: ${part1()}`);
console.log(`Part 2 total squares: ${part2()}`);