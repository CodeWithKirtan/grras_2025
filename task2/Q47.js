let num1 = 12;
let num2 = 4;
let operator = '+'; 

let result;

switch(operator) {
    case '+':
        result = num1 + num2;
        break;
    case '-':
        result = num1 - num2;
        break;
    case '*':
        result = num1 * num2;
        break;
    case '/':
        if(num2 !== 0) {
            result = num1 / num2;
        } else {
            result = "Error: Division by zero!";
        }
        break;
    default:
        result = "Invalid operator!";
}

console.log(`Result: ${result}`);
