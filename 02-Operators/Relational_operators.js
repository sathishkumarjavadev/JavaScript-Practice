//comparing 2 values
console.log(5 < 4); //false
console.log(5 > 4); //true
let data1 = 7 < 6;
console.log(data1); //false

//comparing 2 strings
let data2 = "Pen";
let data3 = "Pencil";
let res1 = data2 < data3; // it calcultes the length of the string and compares the values (3<6)
console.log(res1); //true

//comparing string and values {Note: == checks only value, === checks value and datatype }
let num1 = "3";
let num2 = 3;
let res2 = num1 == num2;
console.log(res2); //true // it cmopares only the value , not the datatype
let res3 = num1 === num2;
console.log(res3); //false // it compares the value and datatype also
