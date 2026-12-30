import { getInput, createMap, removePerimeter, findCornerNodes, getDistances, getAdjacentCorners, getCoordinates, getOrThrow } from "./utils.ts";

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
  let map = createMap(input);
  console.log(map);

  const corners = findCornerNodes(map);
  console.log("corners: ", corners);

  const nodeDists = getDistances(corners[1], map);
  console.log(nodeDists);

  const cornerMap = getAdjacentCorners(corners, nodeDists);
  const adjCorners = [...cornerMap.keys()];
  console.log(cornerMap);

  // find adjacent corner distances
  const adjNode = getOrThrow(cornerMap, adjCorners[0]);
  const adjDists = getDistances(adjCorners[0], map);

  // now check coordinates of nodes: 1, 2, 3, and 2026
  const xy1 = getCoordinates("1", nodeDists, adjDists, adjNode);
  const xy2 = getCoordinates("2", nodeDists, adjDists, adjNode);
  const xy3 = getCoordinates("3", nodeDists, adjDists, adjNode);
  const xy2026 = getCoordinates("2026", nodeDists, adjDists, adjNode);

  const node2vs1 = [xy2[0] - xy1[0], xy2[1] - xy1[1]];
  const node3vs1 = [xy3[0] - xy1[0], xy3[1] - xy1[1]];
  console.log("Coordinates of node 1: ", xy1);
  console.log("node 2 relative to node 1: ", node2vs1);
  console.log("Coordinates of node 3: ", node3vs1);

  const translationXY = [xy1[0] - 47, xy1[1] - 30];
  const translated2026 = [xy2026[0] - translationXY[0], xy2026[1] - translationXY[1]];
  console.log("Coordinates of node 2026: ", translated2026);

}

part1();
part2();
// console.log(`Part 2: ${part2()}`);