var str="hellow";
function reverseVowels(str) {
    const vowels = "aeiouAEIOU";
    let arr = str.split("");
    let i = 0, j = arr.length - 1;

    while (i < j) {
        if (!vowels.includes(arr[i])) {
            i++;
            continue;
        }
        if (!vowels.includes(arr[j])) {
            j--;
            continue;
        }
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        i++;
        j--;
    }

    return arr.join("");
}

        
