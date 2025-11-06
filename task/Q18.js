let num = 1234;
let str = num.toString();
let sum = 0;

for (let i = 0; i < str.length; i++) {
    sum += Number(str[i]); 
}

console.log("Output:", sum);
