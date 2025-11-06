function calculator(a, b, op) {
    if (op === "+") {
        return a + b;
    } else if (op === "-") {
        return a - b;
    } else if (op === "*") {
        return a * b;
    } else if (op === "/") {
        return b !== 0 ? a / b : "Error! Division by zero.";
    } else {
        return "Invalid operation!";
    }
}

let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let operation = prompt("Enter operation (+, -, *, /):");

alert("Result: " + calculator(num1, num2,operation));