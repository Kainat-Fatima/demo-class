var a = 2 + 3;
var b = 3 - 2;
var c = b;
var d = 5 *2;
var e = 6 /2;
var f = 7 % 2;
console.log("add =" + a, b , c , d,e, f);
var inc = a++
// a = a+ 1;
console.log(inc, a)
++inc;
console.log(inc);
inc--;
console.log(inc);
inc--;
console.log(inc);

// if(condition){

// }
// else{

// }
// var marks = 5;
// var attendance = "Full";
// if(marks > 80  || attendance == "Full"){
//     console.log("Pass")
// }
// else{
//     console.log("Fail")
// }


var marks = 5;
var isPresent = false;
if(marks > 80  || !isPresent){
    console.log("Pass")
}
else{
    console.log("Fail")
}


// var speed =parseInt(prompt("Enter speed"));
// if(speed >= 120){
//     alert("E-challaan")
// }
// else if(speed < 120 && speed > 100){
//     alert("Warning")
// }
// else{
//     alert("Good Driving")
// }

var x = true;
if( x == "true"){
    console.log("ok")
}
else{
    console.log("not ok")
}


var num1 = 10;
if(num1 ===10 ){
      console.log(num1)
    num1--``;
      console.log(num1)
  
}