// always use let
// because var have scope issues also if you declare without let or var it is considered as var

let a = 10;
const b = 20;
var c = 30;
d = 40;

if (true) {
  let a = 100;
  const b = 200;
  var c = 300;
  d = 400;
}

console.log(a, b, c, d); //you can see issues

// also in browser console globle scope is different and in node environment globle scope is different

addone(1); // we can access it here

function addone(num) {
  return num + 1;
}

// addtwo(1);      we cannot access it here

const addtwo = function (num) {
  return num + 2;
};
