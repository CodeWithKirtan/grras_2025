let arr = [10, 20, 30, 40, 50];

let min = Math.min(...arr);
let max = Math.max(...arr);

let normalized = arr.map(num => ((num - min) / (max - min)) * 100);

console.log(normalized);
