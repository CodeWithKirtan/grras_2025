let str = "javascript";
let reverseStr = "";

for (let i = str.length - 1; i >= 0; i--) {
    reverseStr += str[i];
}

console.log("Original: " + str);
console.log("Reversed: " + reverseStr);
