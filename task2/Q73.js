function capitalizeWords(sentence) {
    
    let words = sentence.split(" ");

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > 0) {
            
            words[i] = words[i][0].toUpperCase() + words[i].slice(1);
        }
    }

    return words.join(" ");
}

console.log(capitalizeWords("hello world"));         
console.log(capitalizeWords("javascript is fun"));     
console.log(capitalizeWords("make every word capital")); 
