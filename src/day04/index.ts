import { getInput, findSmallestRepeatingUnit} from "./utils.ts";

const input = getInput('input');
// console.log(input);

function part1() {
  let minInstructions: number = 0;

  input.forEach(el => {
    const testBarcode = el;
    const wildcard = "?";
    let instructionCount = 0;
  
    // edge cases
    // if only 1 colour or no colours
    //  > return 1 as smallest instruction
    let colorCheck: string[] = [];
    for (let i = 0; i < testBarcode.length; i++) {
      if (!colorCheck.includes(testBarcode[i]) && testBarcode[i] !== wildcard) {
        colorCheck.push(testBarcode[i]);
      }
      if (colorCheck.length > 1) {
        break;
      }
    }
    
    if (colorCheck.length < 2) {
      instructionCount = 1;
    } else {
      instructionCount = findSmallestRepeatingUnit(testBarcode);
    }

    minInstructions += instructionCount;

    console.log(`Instruction count: ${instructionCount}`);
    console.log(`Running total: ${minInstructions}\n`);
  })
  
  // console.log(`\n******\nRepeating unit: ${repeatingUnit}`);
  console.log(`Final instructions: ${minInstructions}\n******\n`);
}


function part2(){
  // todo
  let longBarcode = "";

  input.forEach(el => {
    longBarcode += el;
  })
  const instructionCount = findSmallestRepeatingUnit(longBarcode);

  console.log(`Part 2: ${instructionCount}`);
}

part1();
part2();
