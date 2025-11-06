let arr = [10, null, 25, undefined, 40, null];

let replaced = arr.map(value => (value == null ? "N/A" : value));

console.log(replaced);
