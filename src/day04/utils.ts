import { readFileSync } from "node:fs";

export function getInput(fileName: string): string[] {
  const input = readFileSync(new URL(`./${fileName}.txt`, import.meta.url), "utf8").trim();
  return input.split(/\r?\n/);
}

export function findSmallestRepeatingUnit(seq: string): number {
  // increase repeating unit size from 2 -> size of the sequence
  for (let i = 2; i < seq.length; i++) {
    // size of repeating unit, i
    // break seq into array of repeating units
    const repArr: string[] = getRepeatingUnitArr(seq, i);
    // console.log(repArr);
    const isRepeating = isArrayRepeating(repArr);
    if (isRepeating) {
      return repArr[0].length;
    }
  }

  return seq.length;
}

function isArrayRepeating(repArr: string[]) {
  for (let i = 0; i < repArr.length - 1; i++) {
    for (let j = i + 1; j < repArr.length; j++) {
      // compare array i with array j
      if (!areArraysTheSame(repArr[i], repArr[j])) {
        return false;
      }
    }
  }
  return true;
}

function areArraysTheSame(arr1: string, arr2: string): boolean {
  const arrLength = arr1.length < arr2.length ? arr1.length : arr2.length;

  for (let i = 0; i < arrLength; i++){
    if (
      arr1[i] !== arr2[i]
      && arr1[i] !== "?" 
      && arr2[i] !== "?"
    ) {
      // console.log(`false: ${arr1} : ${arr2}`)
      return false;
    }
  }
  return true;
}

function getRepeatingUnitArr(seq: string, unitSize: number): string[] {
  const numUnits = Math.floor(seq.length / unitSize);
  const remainder = seq.length % unitSize;
  let unitArr = [];

  for (let i = 0; i < numUnits; i++) {
    unitArr.push(seq.slice(i*unitSize, i*unitSize + unitSize));
  }
  if (remainder > 0) {
    unitArr.push(seq.slice(numUnits*unitSize));
  }

  return unitArr;
}
