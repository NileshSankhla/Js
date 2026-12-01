// Arrow functions
// An arrow function is a kind of function. "Stored in a variable" describes
// where a function is assigned; a variable can hold either a regular or arrow function.

function regularDeclaration(value) {
  return value * 2;
}

const regularExpression = function (value) {
  return value * 2;
};

const double = (value) => value * 2;

console.log(regularDeclaration(3)); // 6
console.log(regularExpression(3)); // 6
console.log(double(3)); // 6

// Arrow syntax:
const square = (number) => number * number; // one expression: returned automatically
const greet = (name) => `Hello, ${name}`; // parentheses may be omitted for one parameter
const add = (first, second) => {
  const result = first + second;
  return result; // with braces, write return yourself
};

console.log(square(4)); // 16
console.log(greet("Ava")); // Hello, Ava
console.log(add(2, 3)); // 5

// Arrows accept parameters normally. Use rest parameters for any number of arguments.
const collect = (...items) => items;
console.log(collect("tea", "coffee")); // ["tea", "coffee"]

// `this` in a regular method comes from the object used to call it.
// An arrow keeps `this` from where it was created.
const person = {
  name: "Ava",

  regularMethod() {
    return this.name;
  },

  makeArrow() {
    return () => this.name;
  },
};

const otherPerson = {
  name: "Ben",
  regularMethod: person.regularMethod,
  getName: person.makeArrow(),
};

console.log(person.regularMethod()); // Ava
console.log(otherPerson.regularMethod()); // Ben: regular method uses the call-site object
console.log(otherPerson.getName()); // Ava: arrow kept `this` from person.makeArrow()

// Useful: an arrow callback keeps the surrounding method's `this`.
const user = {
  name: "Nilesh",
  sayLater() {
    setTimeout(() => console.log(`Hi, ${this.name}`), 0);
  },
};

user.sayLater(); // Hi, Nilesh

// Avoid arrow functions for object methods that need `this`:
// const user = { name: "Ava", sayName: () => this.name };
// The arrow does not get `this` from `user`.

// Key differences: arrows have no own `this` or `arguments`, and cannot be used with `new`.
// For regular functions, `this` depends on how the function is called.
