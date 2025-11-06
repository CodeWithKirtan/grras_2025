
let str = "madam";

let cleanedStr = str.toLowerCase().replace(/\s+/g, "");

let reversedStr = cleanedStr.split("").reverse().join("");

if (cleanedStr === reversedStr) {
    console.log(`${str} is a Palindrome.`);
} else {
    console.log(`${str} is NOT a Palindrome.`);
}
