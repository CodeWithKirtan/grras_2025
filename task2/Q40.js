let char = "QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm";
let pass = "";
let length = 8;

for (let i = 0; i < length; i++) {
  let index = Math.floor(Math.random() * char.length);
  pass += char[index];
}

console.log(pass);