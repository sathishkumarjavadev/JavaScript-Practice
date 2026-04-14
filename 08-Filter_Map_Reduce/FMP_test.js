let price = [82, 83, 78, 84, 92];
//let x = price.filter(p => p>=50)
let x = price
  .filter((p) => p % 2 === 0)
  .map((p) => p * 2)
  .reduce((a, b) => a + b);
console.log(x);

let sum = [1, 2, 3, 4, 5];
let greater3 = sum
  .filter((v) => v >= 3)
  .map((v) => v * 2)
  .reduce((a, b) => a + b);
console.log(greater3);

let sum2 = [2, 4, 6, 8];
let lesser7 = sum2
  .filter((v) => v <= 7)
  .map((v) => v * 2)
  .reduce((a, b) => a + b);
console.log(lesser7);

let sum3 = [1, 2, 3, 4];
let res3 = sum3
  .filter((s) => s >= 0)
  .map((s) => s * 2)
  .reduce((a, b) => a + b);
console.log(res3);

let tenth = [82, 83, 78, 84, 92];
let total = tenth
  .filter((t) => t >= 0)
  .map((t) => t * 1)
  .reduce((a, b) => a + b);
console.log(total);

let markss = [1, 2, 3, 4, 5];
let totalss = markss
  .filter((markss) => markss > 0)
  .map((markss) => markss + markss)
  .reduce((a, b) => a + b);
console.log(totalss);
