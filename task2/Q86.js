let num = 7; 

function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

let result = (num === 2) ? "Even Prime" 
            : (isPrime(num) ? "Prime" : "Not Prime");

console.log(result);
