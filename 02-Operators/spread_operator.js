let hobbies = ["cricket", "football", "basketball"];
let hobbies1 = ["reader", "writers"];
let newArr = [...hobbies, ...hobbies1];
let newArr1 = [...newArr, "fighter"];
hobbies[0] = "baseball";
console.log(newArr, hobbies);
console.log(newArr1);

/*spread operator will spread the values or copy the values from the original array , 
if the original value gets hanged it will no affect the copied array  */
