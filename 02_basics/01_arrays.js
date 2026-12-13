arr = [1, 2, 3, 4];

arr.push(5);
console.log(arr);

arr.unshift(9);
console.log(arr);
arr.pop();
arr.shift();
console.log(arr);

mtr = arr.join();
console.log(mtr);

console.log(typeof arr, "\n", typeof mtr);

// slice vs splice

a = arr.slice(1, 3);
console.log("a", a);
console.log("arr", arr);
b = arr.splice(1, 3);
console.log("b", b);
console.log("arr", arr);

const fruits = ["Apple", "Banana", "Cherry", "Date"];

// 1. Removing elements (start at index 1, delete 2 items)
const removed = fruits.splice(1, 2);

console.log(removed); // ["Banana", "Cherry"] (Returns what was cut out)
console.log(fruits); // ["Apple", "Date"]     (Original array is permanently changed!)

// 2. Adding/Replacing elements (start at index 1, delete 0, insert "Mango")
fruits.splice(1, 0, "Mango");

console.log(fruits); // ["Apple", "Mango", "Date"]
