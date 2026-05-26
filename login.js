
function mesagge (){
    alert("Hello, best developers of the woorld");
}

let name = prompt("Enter your name:");
let num1 = parseFloat(prompt("Enter the first number:"));
let num2 = parseFloat (prompt("Enter the second number:"));


function sayName () {
    return "Hello" + name;
}

function suma (a,b) {
    let result = a + b;
    return result; 
}
function areaRectangulo (base, altura ) {
let res = base * altura;
return res;

}

document.write(sayName());

alert(suma(num1, num2));
alert (areaRectangulo(num1, num2) + "metros cuadrados")


alert("Welcome" + sayName());

let user = document.getElementById("user").Value;

usercorrect="narutoGoku27";
password="1234";

function validateUser (){
    let username=document.getElementById ("user").value;
    let pass=document.getElementById ("password").value;
 if (username==usercorrect && pass==password) {
    alert("")
 }
}
