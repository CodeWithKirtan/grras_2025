let arr = [5, -3, 8, -1, 0, -7, 12];

let noNegatives = arr.map(num => num < 0 ? 0 : num);

console.log(noNegatives);
