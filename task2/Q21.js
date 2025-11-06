let arr = [[1,2],[3,4],[5,6,7]];

let sums = arr.map(innerArr => innerArr.reduce((a,b) => a+b, 0));

console.log(sums);
