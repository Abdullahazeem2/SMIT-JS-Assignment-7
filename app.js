var a = prompt("Saylani head office ");

if ( a == "Bahadrabad") {
   alert("Ok Done ");
};


var correctAns1 = "Hyper text markup language";
var correctAns2 = "Cascading style sheet";
var correctAns3 = "Programming language ha";
var score = 0;
var grade ;

var answer1 = prompt("HTML Full Form ?");

if (answer1 == correctAns1) {
    score++;
}

var answer2 = prompt("CSS Full Form ?");

if (answer2 == correctAns2) {
    score++;
}


var answer3 = prompt("JAVASCRIPT Full Form ?");

if ( answer3 == correctAns3) {
    score++;
}


if (score == 3) {
    grade = "A+";
}

if (score == 2) {
    grade = "B";
}

if (score == 1) {
    grade = "C";
}

if (score == 0) {
    grade = "Failed";
}

console.log("Your grade is" , grade);
console.log("Your score is" , score);

var items = ['cake','samose','snake','biscuit']
var usersName = prompt("enter your abkri items")

if (items.indexOf(usersName.toLowerCase()) != -1){
    console.log(usersName, "avilabe abkri")
}

else {
    console.log(usersName,"not avilabe abkri")
}