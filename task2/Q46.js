
let a = 15;
let b = 42;
let c = 27;


let largest = (a > b) 
                ? (a > c ? a : c) 
                : (b > c ? b : c);

console.log("The largest number is:", largest);
