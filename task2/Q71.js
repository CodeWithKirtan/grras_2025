function hasUniqueChars(str) {
    let seen = new Set();

    for (let char of str) {
        if (seen.has(char)) {
            return false;
        }
        seen.add(char);
    }

    return true; 
}

console.log(hasUniqueChars("hello"));    
console.log(hasUniqueChars("world"));    
console.log(hasUniqueChars("abcdef"));   
