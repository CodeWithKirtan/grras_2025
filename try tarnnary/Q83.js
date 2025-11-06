var year=2026;


var result=(year %400==0)?"leap year":(year %100==0)?"not leap year":year %4==0?"leap year":"not a leap year";


console.log(result);