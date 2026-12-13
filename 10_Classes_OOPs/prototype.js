// since js show inheritance
// what we can do is inject protype inside the object , strings , arrays and after that it will be available accross all elements of same kind

//like
str = "Jai Shree Ram        ";
console.log(str.length); //21
//But we want the true length

// but we need a global method for that

String.prototype.truelength = function () {
  return this.trim().length;
};

console.log(str.truelength());

//same if you add prototype to object it will be available all accross the elements since at top level only object
