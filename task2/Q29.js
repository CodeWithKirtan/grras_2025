let numbers = [1, 2, 3, 4, 5, 6];

let tagged = numbers.map(num => (num % 2 === 0 ? num + " is even" : num + " is odd"));

console.log(tagged);
