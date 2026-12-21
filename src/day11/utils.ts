import * as fs from 'fs';
import { join } from 'node:path';

export function getInput(fileName: string): string[] {
  const path = join(import.meta.dirname, `./${fileName}.txt`)
  const input = fs.readFileSync(path, "utf8");
  return input.split(/\r?\n/);
}

export function getInstruction(input: string) {
  //todo
  // split on '='
  // take second half
  const [, instruction] = input.split("=");
  return instruction.trim();
}

export function parseInstruction(acc: number, instructionLine: string): number {
  
  if (instructionLine.includes('if')) {
    const [op, ifStatement] = instructionLine.split("if");
    const accOp = op.trim();
    const ifOp = ifStatement.trim();

    if (!checkIf(acc, ifOp.trim())) {
      return acc;
    }

    return updateAcc(acc, accOp);
  }

  return updateAcc(acc, instructionLine);
}

function updateAcc(acc: number, op: string): number {
  op.trim();
  const operation = op.split(" ");

  if (operation[0] === 'acc') {
    return acc + Number(operation[2]);
  }

  return Number(operation[0]) - acc;

}

function checkIf(acc: number, ifCheck: string): boolean {
  const [, operator, operand] = ifCheck.split(" ");
  const checkNumber = Number(operand);

  switch (operator) {
    case '>':
      return acc > checkNumber;
    case '<':
      return acc < checkNumber;
    default:
      throw new Error(`Unsupported operand: ${operator}`);
  }
}


// part 2 functions

function reverseCheckIf(acc: number, ifCheck: string): boolean {
  const [, operator, operand] = ifCheck.split(" ");
  const checkNumber = Number(operand);

  switch (operator) {
    case '>':
      return acc > checkNumber;
    case '<':
      return acc < checkNumber;
    default:
      throw new Error(`Unsupported operand: ${operator}`);
  }
}

function reverseUpdateAcc(acc: number, op: string): number {
  op.trim();
  const operation = op.split(" ");

  if (operation[0] === 'acc') {
    return acc - Number(operation[2]);
  }

  return Number(operation[0]) - acc;

}

export function updateAccs(accList: number[], instructionLine: string): number[] {
  let updatedAccList: number[] = [];
  

  for (let i = 0; i < accList.length; i++ ){
    // update acc number
    const originalAcc = accList[i];
    
    // check if it meets the condition
    if (instructionLine.includes('if')) {
      // if it does
      // add updated number AND the number from the condition
      const [op, ifOp] = instructionLine.split("if");

      const newAcc = reverseUpdateAcc(accList[i], op.trim());
      // console.log(`new acc: ${newAcc}`);

      const checkIfNum = Number(ifOp.trim().split(" ")[2]);
      // console.log(`check num: ${checkIfNum}`);

      
      
      if (reverseCheckIf(newAcc, ifOp.trim())) {
        if (!updatedAccList.includes(newAcc)) {
          updatedAccList.push(newAcc);
        }
        
        if (originalAcc < checkIfNum) {
          if (!updatedAccList.includes(originalAcc)) {
            updatedAccList.push(originalAcc);
          }
          
        } else {
          if (!updatedAccList.includes(checkIfNum)) {
            updatedAccList.push(checkIfNum);
          }
        }

      } else {
        // if (!updatedAccList.includes(checkIfNum)) {
        //   updatedAccList.push(checkIfNum);
        // }
        if (!updatedAccList.includes(originalAcc)) {
          updatedAccList.push(originalAcc);
        }
      }
    } else {
      const newAcc = reverseUpdateAcc(accList[i], instructionLine);
      // console.log(`new acc: ${newAcc}`);
      updatedAccList.push(newAcc);
    }

  }

  // console.log(`new accs to from instruction line: ${updatedAccList}\n`);
  return updatedAccList;
}