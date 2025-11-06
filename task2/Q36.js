let headsCount = 0;
let tailsCount = 0;
let tosses = 100;

for (let i = 0; i < tosses; i++) {
    let toss = Math.random() < 0.5 ? "Heads" : "Tails";

    if (toss === "Heads") {
        headsCount++;
    } else {
        tailsCount++;
    }
}

console.log("Heads:", headsCount);
console.log("Tails:", tailsCount);
