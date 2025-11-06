function calculate(a, b, callback) {
    return callback(a, b);
}

let sum = calculate(5, 3, (x, y) => x + y);
let product = calculate(5, 3, (x, y) => x * y);

console.log("Sum = " + sum);       
console.log("Product = " + product);
