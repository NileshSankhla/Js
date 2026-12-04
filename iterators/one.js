// string and object specific loops
arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
for (const i of arr) {
  console.log(i);
}

const greeting = "Jai Shree Ram";

for (const ch of greeting) {
  if (ch === " ") continue;
  console.log(ch);
}

const state = new Map([
  ["RJ", "Rajasthan"],
  ["WB", "West Bengal"],
]);

state.set("HR", "Hriyana");

console.log(state);

for (const name of state) {
  console.log(name); // this is returning array
}

for (const name of state) {
  console.log(name[1]); // array can be accessed via square brackets
}

// const games = { game1: "GTA V", game2: "RDR", game3: "RDR" };

// for (const [key, value] of games) {
//   console.log(`${key} ==> ${value}`);            //since via this method the object is not itteretable
// }

const games = { game1: "GTA V", game2: "RDR", game3: "RDR" };

for (const [key, value] of Object.entries(games)) {
  console.log(`${key} ==> ${value}`);
}
