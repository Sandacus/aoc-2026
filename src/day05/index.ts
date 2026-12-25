import { getInput, getPermsRecursive, generateAvailableNumbers, searchButtonPushes } from "./utils.ts";

const input = getInput("input");

function part1() {
  // console.log(input);
  // get samples of button presses
  // const objects = getSamples([0, 1, 2, 3], [[]], 3);
  // console.log(objects);

  const perms = getPermsRecursive(input, 3);
  console.log(perms.length);
  // console.log(perms);

  // create a hashmap of available numbers from the permutations
  // key > available number (calculated)
  // value > the sequence of button pushes
  const numMap = generateAvailableNumbers(perms);
  // console.log(numMap);

  const sumNums = numMap.keys().reduce((total, num) => total += num, 0);

  const arrNums = numMap.keys();

  
  console.log([...arrNums].sort((a,b) => a-b))
  console.log(`\n****************\nPart1: ${sumNums}\n****************`)

}


function part2(){
  // Recursively calculate the number made by a button push. 
  // Stop looking when the length of possible numbers found does not increase.
  const possibleNumsArr = searchButtonPushes(input);
  // console.log(numMap);

  const sumNums = possibleNumsArr.reduce((tot, num) => tot += num, 0);
  console.log(`\n****************\nPart2: ${sumNums}\n****************`)
}

part1();
part2();

// 35332647
// 29961087