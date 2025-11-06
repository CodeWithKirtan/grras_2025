var otp=""


for(i=0;i<6;i++){
    otp+=Math.round(Math.random()*9)
}

console.log(otp);