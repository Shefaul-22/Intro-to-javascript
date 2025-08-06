let orangePrice = 20;
let chocolate = 0.5;
let applePrice = '20';

console.log(typeof orangePrice);
console.log(typeof chocolate);
console.log(typeof applePrice);
console.log(orangePrice + applePrice); 
// result 2020
console.log(orangePrice + parseInt(applePrice));
// result 40
let age = 'Twenty';
console.log(orangePrice + parseInt(age));
// result NAN because Twenty not a number value
let Age = '20.4'
console.log(orangePrice + parseInt(Age));
// Result is 40 because we converted into a integer value
console.log(orangePrice + parseFloat(Age));
// Now result is 40.4
let a = 0.1;
let b = 0.2;
let total = a + b;
console.log(total);
// result is 0.30000000000000004 
// Now we used toFixed to fixed the value after decimal point
console.log(total.toFixed(2));
console.log(total.toFixed(3));

const num = 50 / 0;
const num1 = -50 / 0;
console.log(num)
console.log(num1)
// Result is +Infinity & -Infinity
 
// String concate
let firstName = "Shefaul";
let lastName = "Karim";
let fullName = firstName + lastName;
console.log(fullName);

let x = 50;
let y = '30';
// Result is 5030
console.log(x + y);
// Result is 20
console.log(x - y);
// Result  is -20
console.log(y - x);










