import { readFileSync } from "node:fs";


export function getInput(fileName: string): string[] {
  const input = readFileSync(new URL(`./${fileName}.txt`, import.meta.url), "utf8").trim();
  return input.split(/\r?\n/);
}

export function createMap(input: string[]): Map<string, Set<string>> {
  let map = new Map<string, Set<string>>();
  for (let i = 0; i < input.length; i++) {
    map = addNodes(input[i], map);
  }

  return map;
}

function addNodes(input: string, map: Map<string, Set<string>>): Map<string, Set<string>> {
  // add nodes to a map of keys of node, with values of a set of connected nodes
  // example input line is of the form '7-8,5,4' then
  // |> add key of 7 with value of (8,5,4)
  // |> add the nodes that are connected to node 7
  // |> add 8: (7)
  // |> add 5: (7)
  // |> add 4: (7)

  const [node, connections] = input.split("-");
  const conns = connections.split(",");

  let conSet = map.get(node) ?? new Set();
  conns.forEach(el => conSet?.add(el));
  map.set(node, conSet);

  conns.forEach(con => {
    let oldSet = map.get(con) ?? new Set();
    map.set(con, oldSet.add(node));
  })

  return map;
}

export function removePerimeter(map: Map<string, Set<string>>) {
  // remove keys
  const mapRemovedNodes = removeKeys(map);

  // update sets of remaining keys
  const mapUpdatedSets = updateSets(mapRemovedNodes);

  return mapUpdatedSets;
}

function removeKeys(map: Map<string, Set<string>>): Map<string, Set<string>> {
  const entries = [...map.entries()];

  entries.forEach(([k, v]) => {
    if (v.size < 4) {
      map.delete(k)
    }
  });

  return map;
}

function updateSets(map: Map<string, Set<string>>): Map<string, Set<string>> {
  const entries = [...map.entries()];
  const nodes = new Set(map.keys());

  entries.forEach(([k, v]) => {
    const updatedSet = v.intersection(nodes);
    map.set(k, updatedSet);
  })

  return map;
}

export function findCornerNodes(map: Map<string, Set<string>>):string[]  {
  // corner node is a node that has only 2 connections
  const entries = [...map.entries()];

  return entries.filter(([k,v]) => v.size === 2).map(([k,_]) => k);
}

export function getDistances(origin: string, map: Map<string, Set<string>>): Map<string, number> {
  // Calculate the distance of each node in the map relative to the 
  // origin node.
  // The distance is just the number of steps taken to reach that node 
  // realtive to starting from the origin.

  const distMap = new Map<string, number>();
  let currDist = 0;

  let currentNode = origin;
  let connectedNodes = map.get(currentNode);
  let nextNodes = new Set<string>;

  if (connectedNodes === undefined) {
    throw new Error("Couldn't find that node to get the distance");
  }

  distMap.set(currentNode, currDist);

  currDist += 1;
  connectedNodes.forEach(node => {
    // Find the node in map and add this node with incremented distance to
    // the distance map. 
    distMap.set(node, currDist);
    // Collect the next lot of connected nodes from the current connected nodes.
    const newNodes = map.get(node) ?? new Set();
    nextNodes = nextNodes.union(newNodes);
  });

  while (nextNodes.size > 0) {
    connectedNodes = nextNodes;
    nextNodes = new Set<string>;
    currDist += 1;

    connectedNodes.forEach(node => {
      if (!distMap.has(node)) {
        distMap.set(node, currDist);
        const newNodes = map.get(node) ?? new Set();
        nextNodes = nextNodes.union(newNodes);
      }
    })
  }

  return distMap;
}

export function getAdjacentCorners(
  corners: string[], nodeDists: Map<string, number>
): Map<string, number> {
  // node with dist zero is reference corner
  const remainingCorners = corners.filter(corner => !(getOrThrow(nodeDists, corner) === 0));
  console.log("remaining corners", remainingCorners);

  const cornerMap = new Map<string, number>;
  let previousDist = 0;
  let previousNode = "0";

  remainingCorners.forEach(corner => {
    if (cornerMap.size == 0) {
      cornerMap.set(corner, getOrThrow(nodeDists, corner))
    } else if (getOrThrow(nodeDists, corner) === previousDist) {
      cornerMap.set(corner, getOrThrow(nodeDists, corner));
    } else if (getOrThrow(nodeDists, corner) < previousDist) {
      cornerMap.delete(previousNode);
      cornerMap.set(corner, getOrThrow(nodeDists, corner));
    }
    
    previousDist = getOrThrow(nodeDists, corner);
    previousNode = corner;
  })

  
  return cornerMap;
}



export function getOrThrow<K, V>(map: Map<K, V>, key: K): V {
  const value = map.get(key);

  if (value === undefined) {
    throw new Error("Couldn't find that key!");
  }

  return value;
}


export function getCoordinates(
  node: string, nodeDists: Map<string, number>, adjDists: Map<string, number>, length: number
): number[] {
  const distA = getOrThrow(nodeDists, node);
  const distB = getOrThrow(adjDists, node);

  const x = (distA - distB + length) / 2;
  const y = (distA + distB - length) / 2;

  return [x, y];
}


