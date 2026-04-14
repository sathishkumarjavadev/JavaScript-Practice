let arr = [1,2,3,4]
let arr1 = [5,6,7,8]

let newArr = arr.concat(arr1)
let newArr1 = arr.concat(12,23,34)

console.log(newArr, newArr1)

//slice method (will create new array , it will not affect the original array)
let arr2 = [1,2,3,4,5,6]
let sliceval = arr2.slice()
console.log(sliceval)
let sliceval2 = arr2.slice(1)
console.log(sliceval2)
let sliceval3 = arr2.slice(2,5)
console.log(sliceval3)

//flat method (will remove the nested array and creates an single array, 
//Note: it will remove the one array only , we need to mention how many we need to remove it)
let arr3 = [1,2,3,[4,5,6,[7,8,9]]]
let arr4 = arr3.flat(Infinity)//in the parameter we have given 3 for three arrays or we can give infinity for n numbers
console.log(arr4)


//fill method
let arr5 = [1,2,3,4,5]
arr5.fill(222,2,4)//it will fill according to the given condition
console.log(arr5)

