// for of loop requires object.entries
// we can use for in loop also

const myObject = {
  en: "english",
  hi: "hindi",
  sci: "science",
  sst: "social science",
};

for (const key in myObject) {
  console.log(`${key} ==> ${myObject[key]}`);
}

const programming = ["java", "cpp", "ruby", "python"];

for (const index in programming) {
  console.log(programming[index]);
}
