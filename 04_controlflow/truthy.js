//if the array is empty it is considered as the truthy so how will you compare it's length

const arr = [];

if (arr.length === 0) console.log("The array is empty\n");
else console.log("The array contains the values");

// same for the object

const cart = {};

if (Object.keys(cart).length === 0) console.log("The Object is Empty ");
else console.log("The object is not empty");

//Nullish Coalescing operator (??) : null undefined

let number;

//number = 10 ?? 5;
// number = null ?? 5;
//number = 5 ?? null;
//number = undefined ?? null;
// number = undefined ?? null ?? 0;
// number = null ?? undefined ?? 0;
number = null ?? undefined; //In JavaScript, the nullish coalescing operator (??) uses the value on its right only when the value on its left is null or undefined.
// number = undefined ?? 4;
// number = 10 ?? undefined;

console.log(number);


