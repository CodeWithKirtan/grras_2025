let year = 2024;

let result = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0) ? "Leap Year" : "Not Leap Year";

console.log(result);
