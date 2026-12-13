str = "Mozilla_Firefox";

// slice follow strict indexing
// substring don't follow strict indexing and treat negatives as zero

mtr = new String("Mozilla_Firefox");

console.log(mtr.slice(0, 10));
console.log(str.slice(0, 10));

console.log(String.prototype.slice.call(str, 0, 10)); //second method

console.log(str.slice(-1)); //start printing from last element to end
console.log(str.slice(-4, -1)); // -1 is not included so from last fourth to last second
console.log(str.slice(-1, -4)); // since follow strict indexig the start can't be greter than end
// it return empty string

console.log(str.slice(1, 4)); // from second element to fourth elemet
console.log(str.slice(0, 4)); //from start to third element
console.log(str.slice(4, 0)); //give empty string
console.log(str.slice(-3, 4)); // it depends on length of string here will be empty string
// since -3 is treated as str.length()-3

console.log(str.substring(1, 4)); //give second to third element
console.log(str.substring(4, 1)); //since strict indexing doesn't apply take start at index 1 and at 4-1 = 3rd index
// if start is greater then end it replaces

console.log(str.substring(-3, 4)); //here negative treated as zero so print from start to 3rd index

console.log(str.substring(3, -4)); // -4 converted to zero then start and end swaps so print 0 to 2nd index
