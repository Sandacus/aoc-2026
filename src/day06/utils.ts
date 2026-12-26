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
  console.log(`Map size: ${map.size}`);
  console.log(`Set size: ${nodes.size}`);
  console.log(`Nodes: ${nodes}`);

  entries.forEach(([k, v]) => {
    const updatedSet = v.intersection(nodes);
    map.set(k, updatedSet);
  })

  return map;
}