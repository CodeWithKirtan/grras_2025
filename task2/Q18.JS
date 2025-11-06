var arr = ["Kirtan Siyal"];

var outt = arr.map(function(b) {
    var chenge = b.split(" ");             
    var out = chenge.map(word => word[0]).join(""); 
    return out;
});

console.log(outt);
