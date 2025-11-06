let participants = ["Kirtan", "Darsh", "Amit", "Sneha", "Priya"];


function pickWinner(names) {
    if (names.length === 0) return null;
    let randomIndex = Math.floor(Math.random() * names.length);
    return names[randomIndex];
}

let winner = pickWinner(participants);
console.log("Winner is:", winner);
