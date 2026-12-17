//  the question is that can we change the value of pi in js
// if yes then how  , if not then why

const descripter = Object.getOwnPropertyDescriptor(Math, "PI");

console.log(descripter);

/*{
  value: 3.141592653589793,
  writable: false,
  enumerable: false,
  configurable: false
} */

// the core engine and many checks prevents this writables to set true so PI can't be changed

//However we can use these with our created objects
// edit via Object.defineProperty

let Obj = {
  name: "chair",
  material: "wood",
  weight: "7KG",
  price() {
    return this.weight.trim().replace(/kg/i, "") * 2;
    //or you can use replace ("KG","") for this specific usecase
  },
};

console.log(Obj.price());

console.log(Object.getOwnPropertyDescriptor(Obj, "weight"));

Object.defineProperty(Obj, "weight", { writable: false, enumerable: false });

console.log(Object.getOwnPropertyDescriptor(Obj, "weight"));

for (const [key, value] of Object.entries(Obj)) {
  const displayedValue = typeof value === "function" ? Obj[key]() : value;
  console.log(`${key} : ${displayedValue}`);
}
// you can see now our weight is not appearing and so on .... 