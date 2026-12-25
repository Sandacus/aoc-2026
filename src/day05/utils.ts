import { readFileSync } from "node:fs";

export function getInput(fileName: string): string[] {
  const input = readFileSync(new URL(`./${fileName}.txt`, import.meta.url), "utf8").trim();
  return input.split(" ")
}

export function getPermsRecursive(items: string[], maxLength: number): string[][] {
  const result: string[][] = [];

  function generate(current: string[]): void {
    if (current.length > 0) {
      result.push(current);
    }

    if (current.length >= maxLength) {
      return;
    }

    for (const item of items) {
      generate([...current, item]);
    }
  }

  generate([]);

  const final_result = result.filter(arr => {
    const allowedStartButtons = [/\[[1-9]\]/, /\[[0]->.*/];
    const notLength2EndWithBackspace = !(arr.length === 2 && arr[1] === "[bksp]");
    
    if (
      allowedStartButtons.some(s => arr[0].match(s))
      && notLength2EndWithBackspace
    ) {
      return arr;
    }
  });

  return final_result;
}

export function generateAvailableNumbers(buttonPushes: string[][]): Map<number, string[][]>  {
  let map = new Map<number, string[][]>();

  // loop through button pushes and calculate the resulting number
  // handle and ignore undefined numbers
  // if a number already exists in map, add the button pushes to the value

  for (let i = 0; i < buttonPushes.length; i++) {

    // console.log(`button presses: ${buttonPushes[i]}`);
    const num = calculateNumber(buttonPushes[i]);

    let newVal = map.get(num) ?? [];
    newVal.push(buttonPushes[i]);
    // console.log(`newVal is: ${newVal}`);
    map.set(num, newVal)
    
    // console.log(`map is now ${map}`);
  }

  return map;
}

function calculateNumber(buttonPushes: string[]): number {
  let num = 0;
  for (let i = 0; i < buttonPushes.length; i++) {
    const button = buttonPushes[i];
    
    // if number push number
    if (/\[[1-9]\]/.test(button)) {
      // console.log("button adds number!")
      const newNum = num.toString() + button[1];
      if (newNum.length <= 4) {
        num = Number(newNum);
      } 
      continue;
    }

    // if multiply multiply current num
    if (button.startsWith("[*")) {
      // console.log("button multiplies number!")
      const newNum = (num * Number(button[2])).toString();
      if (newNum.length <= 4) {
        num = Number(newNum);
      } 
      continue;
    }

    // if divide divide current num
    if (button.startsWith("[/")) {
      // console.log("button divides number!")
      const newNum = (Math.floor(num / Number(button[2]))).toString();
      if (newNum.length <= 4) {
        num = Number(newNum);
      } 
      continue;
    }

    // if oct change number to oct representation
    if (button === "[oct]") {
      // console.log("button converts number to base 8!")
      const newNum = (oct(num, [])).toString();
      if (newNum.length <= 4) {
        num = Number(newNum);
      } 
      continue;
    }
    

    // if bksp remove right most digit (if 1 digit set num to 0)
    if (button === "[bksp]") {
      // console.log("button removes a number!")
      num  = Number(num.toString().slice(0, -1));
      continue;
    }

    // if [x->y] swap x for y
    if (button.includes("->")) {
      const searchNum = button[1];
      const replaceNum = button[4];
      let numString = num.toString();
      for (let i = 0; i < numString.length; i++) {
        if (numString[i] === searchNum) {
          numString = numString.replaceAll(searchNum, replaceNum);
        }
      }
      num = Number(numString);
      continue;
    }
  }

  return num;
}


function oct(num: number, nums: number[]): number {

  if (num > 0) {
    nums.push(num % 8);
    oct(Math.floor(num/8), nums)
  }
  // console.log(`inside oct: ${nums}`);
  let octNum = '';

  let reversedNums = [];
  for (let i = 0; i < nums.length; i++){
    reversedNums.push(nums[nums.length - 1 - i]);
  }
  return Number(reversedNums.reduce((newX, x) => newX + x.toString(), octNum));
}

export function searchButtonPushes(buttons: string[]): number[] {
  let possibleNums: number[] = [0];

  console.log("starting part 2");
  possibleNums = pushButtons(possibleNums, buttons, 0);

  return possibleNums;
}

function pushButtons(possibleNums: number[], buttons: string[], count: number) {
  const previousLength = possibleNums.length;
  const currentNums = [...possibleNums];
  // console.log(possibleNums);
  // console.log(buttons);
  count += 1;
  // console.log(`count: ${count}`);
  for (let j = 0; j < buttons.length; j++) {
    const button = buttons[j];
    for (let i = 0; i < currentNums.length; i++) {
      let num = possibleNums[i];
      // console.log(`num of possible nums: ${num}`);
      // console.log(`button: ${button}`);
      // if number push number
      if (/\[[1-9]\]/.test(button)) {
        // console.log("button adds number!")
        let newNum = "";
        if (num === 0) {
          newNum = button[1];
        } else {
          newNum = num.toString() + button[1];
        }
        
        if (newNum.length <= 4 && !possibleNums.includes(Number(newNum))) {
          possibleNums.push(Number(newNum));
        } 
        
      }
  
      // if multiply multiply current num
      if (button.startsWith("[*")) {
        // console.log("button multiplies number!")
        const newNum = (num * Number(button[2])).toString();
        if (newNum.length <= 4 && !possibleNums.includes(Number(newNum))) {
          possibleNums.push(Number(newNum));
        }
      }
  
      // if divide divide current num
      if (button.startsWith("[/")) {
        // console.log("button divides number!")
        const newNum = (Math.floor(num / Number(button[2]))).toString();
        if (newNum.length <= 4 && !possibleNums.includes(Number(newNum))) {
          possibleNums.push(Number(newNum));
        }
      }
  
      // if oct change number to oct representation
      if (button === "[oct]") {
        // console.log("button converts number to base 8!")
        const newNum = (oct(num, [])).toString();
        if (newNum.length <= 4 && !possibleNums.includes(Number(newNum))) {
          possibleNums.push(Number(newNum));
        }
      }
      
      // if bksp remove right most digit (if 1 digit set num to 0)
      if (button === "[bksp]") {
        // console.log("button removes a number!")
        const newNum = num.toString().slice(0, -1);
        if (newNum.length <= 4 && !possibleNums.includes(Number(newNum))) {
          possibleNums.push(Number(newNum));
        }
      }
  
      // if [x->y] swap x for y
      if (button.includes("->")) {
        const searchNum = button[1];
        const replaceNum = button[4];
        let newNum = num.toString().replaceAll(searchNum, replaceNum);
        if (newNum.length < 5 && !possibleNums.includes(Number(newNum))) {
          possibleNums.push(Number(newNum));
        }
      }
    }
    
  }
  


  if (possibleNums.length == previousLength) {
      return possibleNums;
    }
  
  return pushButtons(possibleNums, buttons, count);

}

  //35410881