const questions = [
    "What is the capital of France?",
    "What is 2 + 2?",
    "Who wrote 'Hamlet'?",
    "What is the largest planet in our solar system?",
    "What is the boiling point of water?",
    "What is the currency of Japan?",
    "Who painted the Mona Lisa?",
    "What is the square root of 64?",
    "What is the chemical symbol for gold?",
    "Who discovered gravity?",
    "What is the fastest land animal?",
    "What is the tallest mountain in the world?",
    "Who is the CEO of Tesla?",
    "What is the formula for water?",
    "What is the largest ocean on Earth?",
    "What is the smallest prime number?",
    "Who wrote '1984'?",
    "What is the main language spoken in Brazil?",
    "What is the freezing point of water?",
    "Who invented the telephone?"
];

function pickRandomQuestion() {
    let randomIndex = Math.floor(Math.random() * questions.length);
    return questions[randomIndex];
}

console.log("that is your randum quation:");
console.log(pickRandomQuestion());
