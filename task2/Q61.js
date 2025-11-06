let n=4;


function factorial(n) {
    if (n < 0) {
        return "Factorial not defined for negative numbers";
    }
    if (n === 0 || n === 1) {
        return 1; // base case
    }
    return n * factorial(n - 1); // recursive case
}

console.log(n);