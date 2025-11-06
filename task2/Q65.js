var array1 = [1, 2, 3, 4];
var array2 = [1, 2, 3, 4];
var array3 = [1, 2, 3, 5];

function arraysEqual(arr1, arr2) {
    if (arr1.length !== arr2.length) {
        return false;
    }

    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }

    return true;
}



console.log(arraysEqual(array1, array2));
console.log(arraysEqual(array1, array3));
