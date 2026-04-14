let arr = [1, 2, 3, 4, 5, 6, 7, 8];

let [a1, a2, a3, ...a4] = arr;
console.log(a4);

// ... is used to store the rest of the values in the new variable
let arr1 = [12, 34, 45, 56, 67];
let [...a] = arr1;
console.log(...a);
