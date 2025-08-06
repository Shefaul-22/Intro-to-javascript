let balance = 1000;
let orange = 1;
let orangePrice = 400;
let totalOrangePrice = 1 * 400;
let apple = 1;
let applePrice = 300;
let totalapplePrice = 1 * 300;
let restBalance = balance - (totalOrangePrice + totalapplePrice);
console.log(restBalance);

// Practice problem 2 . Find the avarage mark 
let mathematicsMark = 75.25;
let biologyMark = 65;
let chemistryMark = 80;
let physicsMark = 35.45;
let banglaMark = 99.50;
let totalMark = mathematicsMark + biologyMark + chemistryMark + banglaMark + physicsMark;
let avarageMark = totalMark / 5;
console.log(avarageMark.toFixed(2));

// Practice  problem 3 . find the remainder
let number = 119;
let remainder = number % 5;
console.log(remainder);

// Practice problem 4 
const a = isNaN('11');
// Result false
console.log(a);
const b = isNaN(2-10);
// Result false 
console.log(b);

const c = isNaN('Hello')
console.log(c);

