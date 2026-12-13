//object.create
//singleton

//object literals

const Mysym = Symbol("Key1");

const JSuser = {
  name: "Ram", // actually the name is "name" js undertsands this
  "Full Name": "Shree Ram Chandra",
  [Mysym]: "user's key", //***different syntex try to remember */
  age: 42,
  location: "Ayodhya",
  mail: "shreeram@god.in",
  isLoggedin: false,
  lastloginDays: ["Mondays", "Tuesdays"],
};

console.log(JSuser.mail); // Both method will work but in key pair
console.log(JSuser["mail"]); //only this will work
console.log(JSuser["Full Name"]); //here only this method will work
console.log(JSuser[Mysym]); //***access syntex is different too */

/*simply assign values in objects if want that it shouldn't be then use Object.freez */

JSuser.age = 50;

// Object.freeze(JSuser);

// JSuser.age = 51;
// console.log(JSuser);

JSuser.greeting = function () {
  console.log(`Hello ${this.name} !!`);
};

console.log(JSuser.greeting()); //**this line will give undefined at last because after
//fxn execution since fxn return nothing it will default print undefined **//

//If you only want the greeting, call the function without the outer console.log:
JSuser.greeting();

//Alternatively, make the function return the greeting, then print the returned value:
JSuser.greeting = function () {
  return `Hello ${this.name} !!`;
};

console.log(JSuser.greeting());

