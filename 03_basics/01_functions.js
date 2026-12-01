// Rest operator in fxn

function CalculateCartPrice(...items) {
  return items;
}

console.log(CalculateCartPrice(100, 200, 300));

//now consider

function totalTaskAssigned(val1, val2, ...rest) {
  return rest;
}

console.log(totalTaskAssigned(1, 1, 1, 1, 2, 2, 2, 25, 25, 32)); //first two ones will go to val1 and val2 rest go to rest array

appuser = {
  name: "Nilesh",
  age: 18,
  mail: "mail@user.com",
};

function greetuser(anyuser) {
  console.log(`Have a good Day ${anyuser.name}`);
  return;
}

greetuser(appuser);
