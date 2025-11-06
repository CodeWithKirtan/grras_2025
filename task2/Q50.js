let a = 5;
let b = 5;
let c = 8;

if (a + b > c && a + c > b && b + c > a) {
    if (a === b && b === c) {
        console.log("The triangle is Equilateral.");
    } else if (a === b || b === c || a === c) {
        console.log("The triangle is Isosceles.");
    } else {
        console.log("The triangle is Scalene.");
    }
} else {
    console.log("The sides do not form a valid triangle.");
}
