let str = "programming";

let chars = str.split("");

let freq = {};
chars.map(char => {
    freq[char] = (freq[char] || 0) + 1;
});

console.log(freq);
