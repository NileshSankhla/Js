const appuser = new Object();
//OR
const webuser = {};

appuser.id = "cawf1645";
appuser.mail = "Mail@mail.com";
appuser.isloggedin = false;

const obj1 = { 1: "a", 2: "b", 3: "c", 4: "d" };
const obj2 = { 5: "a", 6: "b", 7: "c", 8: "d" };

obj3 = { obj1, obj2 }; //it will give object inside object

obj3 = Object.assign({}, obj1, obj2); // the very first {} is the destination if you don't assign that obj1 will be new destination and also it will be altered

// else you can use the convenient option ever the spread operator

obj3 = { ...obj1, ...obj2 };

console.log(Object.keys(obj3)); //return keys in array
console.log(Object.values(obj3)); //return values in array
console.log(Object.entries(obj3)); //return arrays containing key value pair of each

console.log(appuser.hasOwnProperty("mail")); // check whether the object have that property or not

//**Sometime we don't want that while accessing the element from object we always use long bulky method of object.element */
/*because sometimes the element name or object name may be longer making our code is messy  */
/*so we will use the method of destructure  */

//like

webuser.favouriteMoviesType = "Action";

const { favouriteMoviesType: type } = webuser; //now i can access webuser.favouriteMoviesType directly with type ****

console.log(type);

//here i have provided other name like type if you don't do that you will be having same name but no need to use object. method

//*****remember that in react you will find all this usefull   */
