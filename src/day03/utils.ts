import { readFileSync } from "node:fs";

export type Coordinate = readonly [row: number, col: number];

export function getInput(fileName: string): string[][] {
  const input = readFileSync(new URL(`./${fileName}.txt`, import.meta.url), "utf8").trim();
  return input.split(/\r?\n/).map(line => line.split(""))
}

function isTree(treeArr: Coordinate, forestArr: string[][]): boolean {
  const [row, col] = treeArr;
  return forestArr[row][col] == '#';
}

export function findTrees(forestArr: string[][]): Coordinate[] {
  // return array of coordinates
  const treeLocationArr: Coordinate[] = [];

  for (let i = 0; i < forestArr.length; i++) {
    for (let j = 0; j< forestArr.length; j++) {
      const point: Coordinate = [i, j];
      if (isTree(point, forestArr)) {
        treeLocationArr.push(point);
      }
    }
  }

  return treeLocationArr;
}

export function findSquares(treeLocation: Coordinate, treeLocationArr: Coordinate[], forestSize: number) {
  const [row, col] = treeLocation;
  let squares = 0;
  // check square sizes from 1 to (forestSize - 1)
  for (let i = 1; i < forestSize; i++) {
    if (row + i > forestSize || col + i > forestSize) {
      continue;
    }
    const bottomLeft: Coordinate = [row+i, col];
    const topRight: Coordinate = [row, col+i];
    const bottomRight: Coordinate = [row + i, col + i];
    if (
      treeLocationArr.some(tree => tree[0] == bottomLeft[0] && tree[1] == bottomLeft[1]) 
      && treeLocationArr.some(tree => tree[0] == topRight[0] && tree[1] == topRight[1]) 
      && treeLocationArr.some(tree => tree[0] == bottomRight[0] && tree[1] == bottomRight[1])
    ) {
        // console.log(`Square corners\n top left: ${treeLocation}\n bottom left: ${bottomLeft}\n top right: ${topRight}\n bottom right: ${bottomRight}\n`);
      squares += 1;
    }
  }

  return squares;
}

export function findRotatedSquares(treeLocationArr: Coordinate[], forestSize: number) {
  // tree location arr should be the truncated array from the point of the current location onwards
  // So, if treeLocation is the coordinate from treeArray[idx] where idx is 3
  // then the treeLocationArr passed in should be treeArray.slice(4)
  // console.log(treeLocationArr);

  const numTrees = treeLocationArr.length;
  let squares = 0;
  
  for (let i = 0; i < numTrees - 3; i++) {
    // first corner can't be on either edge so col != 0 or col != col.length
    const [c1Row, c1Col] = treeLocationArr[i];
    if (c1Col == 0 || c1Col == forestSize) {
      continue;
    }
    // console.log(`point: ${c1Row}, ${c1Col}`);
    
    for (let j = i+1; j < numTrees -2; j++){
      // second corner needs to be on a row below fist corner
      const [c2Row, c2Col] = treeLocationArr[j];
      if (c2Row <= c1Row) {
        continue;
      }
      // console.log(`point: ${trRow}, ${trCol}`);

      for (let k = j+1; k < numTrees - 1; k++) {
        //third corner needs to be on a row below first corner
        const [c3Row, c3Col] = treeLocationArr[k];
        if (c3Row <= c1Row) {
          continue;
        }
        // console.log(`point: ${blRow}, ${blCol}`);

        // if the angle between these three points is not perpendicular move on
        // dot product to determine if lines are perpendicular
        const angle_sidec1c2_sidec1c3 = ((c1Row - c2Row) * (c1Row - c3Row)) + ((c1Col - c2Col) * (c1Col - c3Col));
        if (angle_sidec1c2_sidec1c3 != 0) {
          continue;
        }

        for (let m = k + 1; m < numTrees; m++) {
          // fourth corner needs to be below both second and third corners
          // and away from the column edges
          const [c4Row, c4Col] = treeLocationArr[m];
          if (c4Row <= c2Row || c4Row <= c3Row || c4Col == 0 || c4Col == forestSize) {
            continue;
          }
          // console.log(`point: ${brRow}, ${brCol}`);
      
          const sidec1c2 = (c1Row - c2Row)**2 + (c1Col - c2Col)**2;
          const sidec1c3 = (c1Row - c3Row)**2 + (c1Col - c3Col)**2;
          const sidec2c4 = (c4Row - c2Row)**2 + (c4Col - c2Col)**2;
          const sidec3c4 = (c4Row - c3Row)**2 + (c4Col - c3Col)**2;
      
          // console.log(`side 1: ${side1}`);
          // console.log(`side 2: ${side2}`);
          // console.log(`side 3: ${side3}`);
          // console.log(`side 4: ${side4}`);

          // for a square
          // lengths need to be equal
          const lengthCheck: boolean = sidec1c2 == sidec1c3 && sidec1c3 == sidec2c4 && sidec2c4 == sidec3c4;
          
          // angles need to be 90deg
          // already checked sidec1c2 ^ sidec1c3 is perpendicular
      
          if (lengthCheck) {
              // console.log(`corner 1: ${[c1Row, c1Col]}`)
              // console.log(`corner 2: ${[c2Row, c2Col]}`)
              // console.log(`corner 3: ${[c3Row, c3Col]}`)
              // console.log(`corner 4: ${[c4Row, c4Col]}`)
              // console.log(`\n`)
              squares += 1;
            }
        }
        
      }
    }
  }

  return squares;
}