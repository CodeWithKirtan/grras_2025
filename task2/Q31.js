let char = "QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm!@#$%^&1234567890";
let pass = "";
let length = 12;

for (let i = 0; i < length; i++) {
  let index = Math.floor(Math.random() * char.length);
  pass += char[index];
}

console.log(pass);
