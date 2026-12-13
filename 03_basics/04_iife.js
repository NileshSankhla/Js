// immediately invoked fxn expressions

(function first() {
  //named IIFE
  console.log("DB Connected");
})(); // this semicolon is very important here

((serverName) => {
  console.log(`Connection established with ${serverName}`);
})("Superserver");

// first i thougth that the isolation work can be done by all functions so why there is specific need of iife then i realised that actually in regualar function their name is accessecible while in iife all are private

// write an example of IIFE

((hello) => {
  console.log(hello);
})("surperised this is actually string name not only hello ");
