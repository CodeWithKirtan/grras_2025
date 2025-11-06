let isPalindrome = words.map(word => {
    let reversed = word.split("").reverse().join("");
    return word === reversed;
});
