let num = 0;
console.log(typeof (num));

let num1 = String(123);
console.log(typeof(num1));

let x;
console.log(x,typeof(x));
x=9;
console.log(x,typeof(x));
x=x+"";
console.log(x,typeof(x));
x=x-2;
console.log(x,typeof(x));
x=!x;
console.log(x,typeof(x));

console.log(Boolean(0));//prints false
console.log(Boolean(-1));//prints true
console.log(Boolean(1));//prints true
console.log(Boolean(null));//prints false
console.log(Boolean(undefined));//prints false