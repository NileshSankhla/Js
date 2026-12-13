let programming = ["cpp", "java", "python", "ruby"];

programming.forEach(function (name) {
  console.log(name);
});

programming.forEach((element) => {
  console.log(element);
});

// we can also give reference of fxn defined earlier

function print(item) {
  console.log(item);
}

programming.forEach(print);

programming.forEach((value, index, array) => {
  //for each have access of these three
  console.log(value, index, array);
});

const codeExt = [
  { languageName: "c++", languageFileName: "cpp" },
  { languageName: "java", languageFileName: "java" },
  { languageName: "python", languageFileName: "py" },
];

codeExt.forEach((item) => {
  console.log(item.languageFileName);
});
