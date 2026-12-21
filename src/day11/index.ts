import { getInput, getInstruction, parseInstruction, updateAccs } from "./utils.ts";
import * as fs from 'fs';


const input = getInput('test');

function part1() {
  // console.log(input);

  // start acc = 2026
  let acc = 2026;

  for (let i = 0; i < input.length; i++) {
    const instruction = getInstruction(input[i]);

    // update acc
    acc = parseInstruction(acc, instruction);
  }

  console.log(`Part 1: final acc: ${acc}\n`);
}


function part2(){
  // we want to work backwards from last instruction to first
  // keep an array of possible accs
  // start from 2026 final accs
  let accs = [2026];
  const numInstructions = input.length;

  for (let i = 0; i < numInstructions; i++) {
    console.log(input[numInstructions - 1 - i]);
    
    const instruction = getInstruction(input[numInstructions - 1 - i]);

    // update acc
    accs = updateAccs(accs, instruction);
    
    
  }
  console.log(`\n${accs.sort()}\n`);
  console.log(`Part 2: final acc: ${accs.length}`);
}

part1();
part2();

// 104976 too low
