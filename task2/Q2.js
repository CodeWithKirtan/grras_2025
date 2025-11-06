let num = 0;
for (let i = 1; i <= 3; i++) {
  let lins = "";
  for (let j = 1; j <= i; j++) {
    lins += j + " ";
    num++;
  }
  console.log(lins);
}
