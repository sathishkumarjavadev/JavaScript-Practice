// function greetconcole(name) {
//   console.log("hi1");
// }

// function greetHeading(name0) {
//   console.log("hi2");
// }

// function greet(callback) {
//   callback("sathish");
// }
// greet(greetconcole); // in this we have passed a normal function as a paramter for the callback function
// greet(greetHeading); // this function also passed as a paramater

// console.log("hello");

//example 2
// function add(callback, a, b) {
//   console.log(a + b);
//   callback(1, 1);
// }
// function subtract(num1, num2) {
//   console.log(num1 + num2);
// }
// add(subtract, 10, 10);

//example 3 { this example is simpler to understand }

function add(callback, a, b) {
  callback(1, 1);
  console.log(a + b);
}
function subtract(num1, num2) {
  console.log(num1 + num2);
}
add(subtract, 10, 10);
