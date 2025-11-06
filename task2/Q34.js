function getRandomHexColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    let hr = r.toString(16).padStart(2, "0");
    let hg = g.toString(16).padStart(2, "0");
    let hb = b.toString(16).padStart(2, "0");

    return `#${hr}${hg}${hb}`;
}

console.log(getRandomHexColor());
console.log(getRandomHexColor());
console.log(getRandomHexColor());
