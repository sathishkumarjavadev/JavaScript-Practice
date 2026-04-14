let num1 = 6;
let num2 = 5;
let add = num1 + num2;
let sub = num1 - num2;
let mul = num1 * num2;
let div = num1 / num2;
let rem = num1 % num2;
console.log("sum= "+add,", dif= "+sub,", mul="+mul,", div="+div,", rem="+rem);

let num3 = true; //true --> 1 
let num4 = false; //false  --> 0
let res = num3 + num4;
console.log(res);

let num5 = 5;
//num5 = num5 + 5; // or 
num5 += 5;
num5++;
console.log(num5);


let num6 =6;
console.log(num6);
let num7 = num6++;//post increment , it prints first and then increased by one  
console.log(num7);
let num8 = ++num6;//pre increment , it increases value by one, and then prints
console.log(num8);

// to find cude of the number
let num9 = 9;
let cube = num9 * num9 * num9;
console.log(cube);

let cube2 = Math.pow(9,3);
console.log(cube2);

let cube3 = 9**3;
console.log(cube3);