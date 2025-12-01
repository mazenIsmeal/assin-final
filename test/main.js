// var select = document.getElementById('select');
// var years = '';

// for(var i = 1950; i <= 2025; i++) {
//     years += `<option>${i}</option>`
// }

// select.innerHTML = years;

// task 1
/*
Problem Description
Ask user for their name and age, then display a personalized message using console.log()
*/

// var name = window.prompt("Enter your name");
// var age = window.prompt("Enter your age");

// console.log(
//   `Hello ${name}! You are ${age} years old and you were born around ${
//     2025 - age
//   }`
// );
// "Hello Ahmed! You are 20 years old and you were born around 2005"

/* task 2
Currency converter: get amount in EGP, convert to USD, EUR, GBP. USD=47.22, EUR=54.35, GBP=61.95
*/

// var converterCurrency = Number(window.prompt("enter the Currency"));

// var usd = converterCurrency / 47.22
// var eur = converterCurrency / 54.35
// var gbp = converterCurrency / 61.95

// var one = usd.toFixed(2)
// var two = eur.toFixed(2)
// var three = gbp.toFixed(2)

// console.log(`${converterCurrency} EGP = $${one} USD, €${two} EUR, £${three} GBP`);

/* 
Problem Description
Get a number from user, check if it's even or odd, display result
"24 is an even number"
*/

// var even = +window.prompt('enter number');

// if (even % 2 === 0) {
//     console.log(`${even} is an even number`);
// } else {
//     console.log(`${even} is an odd number`);
// }

/*
Problem Description
Declare a variable `hour` and assign it a number between 0 and 23. Use an `if-else if-else` statement to log "Good morning!" (0-11), "Good afternoon!" (12-17), or "Good evening!" (18-23)

*/

// var hour = window.prompt('enter hour');

// if(hour >= 0 && hour <= 11) {
//     console.log('Good morning!');
// } else if(hour >= 12 && hour <= 17) {
//     console.log('Good afternoon!');
// } else if (hour >= 18 && hour <= 23) {
//     console.log('Good evening!');
// }

/*  
Ask for three subject scores, calculate average and display pass/fail status (pass >= 50)
*/

// var score1 = +window.prompt('enter score 1')
// var score2 = +window.prompt('enter score 2')
// var score3 = +window.prompt('enter score 3')

// var result = (score1 + score2 + score3) / 3;
// var res = result.toFixed(2)

// if (result >= 50) {
//     console.log(`Average: ${res}, Status: Pass`);
// } else {
//     console.log(`Average: ${res}, Status: Fail`);
// }

/* 
Get two numbers and an operator (+,-,*,/), perform calculation and display result
*/

// var num1 = +window.prompt('enter number 1')
// var num2 = +window.prompt('enter number 2')
// var operator = window.prompt('enter operator');

// switch(true) {
//     case (operator == '+'):
//     var res = num1 + num2
//     console.log(`${num1} ${operator} ${num2} = ${res}`);
//     break;
//     case (operator == '*'):
//     var res = num1 * num2
//     console.log(`${num1} ${operator} ${num2} = ${res}`);
//     break;
//     case (operator == '-'):
//     var res = num1 - num2
//     console.log(`${num1} ${operator} ${num2} = ${res}`);
//     break;
//     case (operator == '/'):
//     var res = num1 / num2
//     console.log(`${num1} ${operator} ${num2} = ${res}`);
//     break;
// }

/*
Get a number, print its multiplication table from 1 to 10 with formatting
*/

// var num = window.prompt('enter number');

// for(var i = 1; i <= 10; i++) {
//     var res = num * i;
//     console.log(`${num} x ${i}= ${res} \n`);
// }

/*
Use a `for` loop to print even numbers from 2 to 10
*/

// for(var i = 2; i <= 10; i++) {
//     if(i % 2 === 0) {
//         console.log(i)
//     }
// }

/*
Use a `for` loop to calculate the factorial of 5 (5*4*3*2*1). Log the final result, not the intermediate steps
*/

// for(var i = 0; i < 10; i++) {
//     if(i === 5) {
//         console.log(5*4*3*2*1);
//         break;
//     }
// }

/*
Use a `while` loop to find the smallest integer `n` such that `n * n` is greater than 50. Log `n`
*/

// var n = 0;

// while(n <= 10) {
//     n++;
//     if(n * n > 50) {
//         console.log(n)
//         break;
//     }
// }

/*
Get two numbers from user, swap their values without using a third variable, display them after swapping (Intermediate)
*/

// var num1 = window.prompt('enter first number');
// var num2 = window.prompt('enter last number');

// console.log(`After Swapping: num1=${num2}, num2=${num1}`);

/*
Get user age and ticket status, determine if can enter movie (age >= 18 OR hasTicket)
*/

// var age = +window.prompt("age");
// var ticket = window.prompt("ticket");
// if (age >= 18 || ticket == "yes") {
//   console.log("Access granted: true");
// } else if (age < 18 || ticket == "no") {
//   console.log("Access granted: false");
// }

/*
Get purchase amount, calculate tax (10%), discount if > $100 (5% off), final price
*/

// var num = +window.prompt('enter number');

// var tax = num * 0.1;

// if(num > 100) {
//     var dis = num * 0.05;
//     var final = num + dis;
//     console.log(`Subtotal: $${num}, Tax: $${tax}, Discount: $${dis}, Final: $${final}`)
// }else {
//     var final = num + tax;
//     console.log(`Subtotal: $${num}, Tax: ${tax}, Discount: $0, Final: $${final}`)
// }

/*
Get three numbers, find and display the largest using nested if statements
*/
// xxxxxxxxxxxxxxxxxxxxxxxx
// var num1 = window.prompt('enter number 1')
// var num2 = window.prompt('enter number 2')
// var num3 = window.prompt('enter number 3')

// if(num1 >= num2 && num1 >= num3) {
//     console.log(num1)
// } else if(num2 >= num1 && num2 >= num3) {
//     console.log(num2)
// }else {
//     console.log(num3)
// }

// if(num1 >= num2 && num1 >= num3) {
//     console.log(num1);
//     if(num2 >= num1 && num2 >= num3) {
//         console.log(num2)
//     } else {
//         console.log(num3);
//     }
// }

// xxxxxxxxxxxxxxxxxxxxxx
// var a =+window.prompt('number1');
// var b =+window.prompt('number2');
// var c =+window.prompt('number3');

//   if(a > b){
//     if(a > c){
//         console.log(`Largest number is: ${a}`);

//     }else{
//         console.log(`Largest number is: ${c}`);

//     }
//   }else if(b>c){
//         console.log(`Largest number is: ${b}`);

//     }else{
//         console.log(`Largest number is: ${c}`);

//   }

/*
Ask for hours worked and hourly rate, calculate salary with overtime (>40 hrs = 1.5x rate)
*/

// var hourWork = +window.prompt('enter hour work');
// var salaryHour = +window.prompt('enter salary hour')

// if(hourWork <= 40) {
//     var res1 = hourWork * salaryHour;
//     console.log(`Regular: $${res1}, Overtime: $0, Total: $${res1}`)
// }else if(hourWork >= 40) {
//     var salary = hourWork * 40;
//     var overtime = hourWork - 40;
//     var overtimePay = overtime * salaryHour * 1.5
// }

// var total = res1 + overtimePay;
// console.log(total);

// var hoursWorked = +window.prompt("enter hour work");
// var hourlyRate = +window.prompt("enter salary hour");

// var regularPay;
// var overtime;
// var overtimePay;
// var total;

// if (hoursWorked <= 40) {
//   regularPay = hoursWorked * hourlyRate;
//   overtime = 0;
//   overtimePay = 0;
// } else {
//   regularPay = 40 * hourlyRate;
//   overtime = hoursWorked - 40;
//   overtimePay = overtime * hourlyRate * 1.5;
// }

// total = regularPay + overtimePay;

// console.log(
//   `Regular: $${regularPay}, Overtime: $${overtimePay}, Total: $${total}`
// );

/*
BMI Calculator: get weight(kg) and height(m), calculate BMI, categorize. Categories: Underweight(<18.5), Normal(18.5-24.9), Overweight(25-29.9), Obese(30+)
*/

// var width = window.prompt("enter width");
// var height = window.prompt("enter height");

// var bmi = width / (height * height);
// var resultBmi = bmi.toFixed(2);

// if (resultBmi < 18.5) {
//   console.log(`BMI: ${resultBmi} - Normal weight`);
// } else if (resultBmi >= 18.5 && resultBmi <= 24.9) {
//   console.log(`BMI: ${resultBmi} - Normal weight`);
// } else if (resultBmi >= 25 && resultBmi <= 29.9) {
//   console.log(`BMI: ${resultBmi} - Overweight`);
// } else if (resultBmi >= 30) {
//   console.log(`BMI: ${resultBmi} - Obese`);
// }

// for(var i = 0; i <= 100; i++) {
//     console.log(i);
//     if(i % 3 === 0 && i % 5 === 0) {
//         console.log('FizzBuzz')
//     }
//     if (i % 3 === 0) {
//         console.log('Fizz')
//     }
//     if(i % 5 === 0) {
//         console.log('Buzz')
//     }

// }

// for (let i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log(' FizzBuzz ');
//   } else if (i % 3 === 0) {
//     console.log(' Fizz ');
//   } else if (i % 5 === 0) {
//     console.log(' Buzz ');
//   } else {
//     console.log( i );
//   }
// }يعني هنا كان المفروض نعمل else في الاخري

/*
Create a simple ATM: get operation (1:Balance, 2:Withdraw, 3:Deposit) and amount, process it
*/

// var operation = +window.prompt("enter number 1,2,3");
// switch (operation) {
//   case 2:
//     var amount = +window.prompt("amount");
//     break;
//   case 3:
//     var amount = +window.prompt("amount");
//     break;
// }

// var currentBalance = +window.prompt("Enter balance");

// switch (operation) {
//   case 1:
//     console.log(`Your balance is: $${currentBalance}`);
//     break;
//   case 2:
//     console.log(
//       `Withdrew $${amount}. New balance: $${currentBalance - amount}`
//     );
//     break;
//   case 3:
//     console.log(
//       `Deposited $${amount}. New balance: $${currentBalance + amount}`
//     );
//     break;
// }

// // var balance = 500;

// var op = +window.prompt(" cach 1 sahb 2 edaay 3 ");

// switch (op) {
//   case 1:
//     //prompt balance
//     console.log(`Your balance is: $${balance}`);
//     break;

//   case 2:
//     //prompt balance , amount

//     var Withdrew = +window.prompt("Withdrew ...");
//     if (Withdrew > balance) {
//       console.log(`no monay`);
//     } else {
//       balance -= Withdrew;
//       console.log(`Withdrew $${Withdrew}. New balance: $${balance}`);
//     }
//     break;

//   case 3:
//     //prompt balance ,amount

//     var edaay = +window.prompt("what is edaay");
//     balance += edaay;
//     console.log(`Deposited $${edaay}. New balance: $${balance}`);
//     break;

//   default:
//     console.log("اختيار غير صحيح، اختر 1 أو 2 أو 3");
// }

// var n = +window.prompt("enter number");

// var result = "";
// for (var i = 1; i < n; i++) {
//   for (var j = 1; j <= i; j++) {
//     result += "*";
//   }
//   console.log(result);
// }

// let n = +window.prompt("enter number");

// for (var i = 1; i <= n; i++) {
//   var row = "";
//   for (let j = 1; j <= i; j++) {
//     row += "*";
//   }
//   console.log(row);
// }

// var x = window.prompt("enter num");

// for (var i = 1; i <= x; i++) {
//   line = "";
//   for (var f = 1; f <= i; f++) {
//     line += "*";
//   }
//   console.log(`${line}\n`);
// }
