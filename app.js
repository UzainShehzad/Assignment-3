// var city = prompt("In wich city you are living.. /n Please Input City Name")
// if (city === "Karachi");
// console.log("Welcome to the city of lights.")

// let gender = prompt("Enter your gender (male/female):");
// if (gender === "male") {
//     alert("Good Morning Sir");
// } else if (gender === "female") {
//     alert("Good Morning Ma’am");
// } else {
//     alert("Invalid input. Please enter male or female.");
// }

// let signal = prompt("Enter traffic signal color (Red, Yellow, Green):");

// if (signal === "Red" || signal === "red" || signal === "RED") {
//     alert("Must Stop");
// } 
// else if (signal === "Yellow" || signal === "yellow" || signal === "YELLOW") {
//     alert("Ready to move");
// } 
// else if (signal === "Green" || signal === "green" || signal === "GREEN") {
//     alert("Move now");
// } 
// else {
//     alert("Invalid color. Please enter Red, Yellow, or Green.");
// }


// let fuel = prompt("Enter remaining fuel in litres:");

// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
// } else {
//     alert("Fuel level is OK");
// }

// var a = 4;
// if (++a === 5){
// alert("given condition for variable a is true");
// }

// var sub1 = prompt("Enter marks of subject 1:");
// var sub2 = prompt("Enter marks of subject 2:");
// var sub3 = prompt("Enter marks of subject 3:");
// var totalMarks = prompt("Enter total marks:");

// var obtained = Number(sub1) + Number(sub2) + Number(sub3);

// var percentage = (obtained / totalMarks) * 100;

// var grade;
// var remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// }
// else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// }
// else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// }
// else if (percentage < 40) {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.write("<h1>Marks Sheet</h1>");
// document.write("Total marks: " + totalMarks + "<br>");
// document.write("Marks obtained: " + obtained + "<br>");
// document.write("Percentage: " + Math.round(percentage) + "%<br>");
// document.write("Grade: " + grade + "<br>");
// document.write("Remarks: " + remarks);


// var secret = 7;   // any number from 1 to 10
// var guess = prompt("Guess the secret number (1 to 10):");

// if (guess == secret) {
//     alert("Bingo! Correct answer");
// }
// else if (Number(guess) + 1 == secret) {
//     alert("Close enough to the correct answer");
// }
// else {
//     alert("Wrong answer");
// }

// var num = prompt("Enter a number:");

// if (num % 3 == 0) {
// // // // // //     alert("The number is divisible by 3");
// // // // // // }
// else {
//     alert("The number is NOT divisible by 3");
// }

// var num = prompt("Enter a number:");

// if (num % 2 == 0) {
//     alert("Even number");
// }
// else {
//     alert("Odd number");
// }

// var T = prompt("Enter temperature:");

// if (T > 40) {
//     alert("It is too hot outside.");
// }
// else if (T > 30) {
//     alert("The Weather today is Normal.");
// }
// else if (T > 20) {
//     alert("Today’s Weather is cool.");
// }
// else if (T > 10) {
//     alert("OMG! Today’s weather is so Cool.");
// }
// else {
//     alert("It is very cold.");
// }

// var num1 = prompt("Enter first number:");
// var num2 = prompt("Enter second number:");
// var op = prompt("Enter operation (+, -, *, /, %):");

// num1 = Number(num1);
// num2 = Number(num2);

// var result;

// if (op == "+") {
//     result = num1 + num2;
// }
// else if (op == "-") {
//     result = num1 - num2;
// }
// else if (op == "*") {
//     result = num1 * num2;
// }
// else if (op == "/") {
//     result = num1 / num2;
// }
// else if (op == "%") {
//     result = num1 % num2;
// }
// else {
//     result = "Invalid operation";
// }

// alert("Result: " + result);


// var ch = prompt("Enter any character:");

// var code = ch.charCodeAt(0);

// if (code >= 48 && code <= 57) {
//     alert("It is a number");
// }
// else if (code >= 65 && code <= 90) {
//     alert("It is an uppercase letter");
// }
// else if (code >= 97 && code <= 122) {
//     alert("It is a lowercase letter");
// }
// else {
//     alert("It is another symbol");
// }


// var a = prompt("Enter first integer:");
// var b = prompt("Enter second integer:");

// var a = Number(a);
// var b = Number(b);

// if (a > b) {
//     alert(a + " is larger");
// }
// else if (b > a) {
//     alert(b + " is larger");
// }
// else {
//     alert("Both numbers are equal");
// }


// var num = prompt("Enter a number:");
// num = Number(num);

// if (num > 0) {
//     alert("Positive number");
// }
// else if (num < 0.99) {
//     alert("Negative number");
// }
// else {
//     alert("Zero");
// }


// var ch = prompt("Enter a single character:");
// ch = ch.toLowerCase();

// if (ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u") {
//     alert(true);
// }
// else {
//     alert(false);
// }



// // ========== Correct Fixed Code: =========== //

// var greeting;
// var hour = 13;

// if (hour < 18) {
//     greeting = "Good day";
// }
// else {
//     greeting = "Good evening";
// }
