//function without parameter

function greet()
{
    return "hello world";
}
let str = greet();
console.log(str);

//---------

//function with parameter

function greet(user)
{
    return `Hello ${user}`;
}
let user = 'sathish';
let str1 = greet(user);
console.log(str1);

//-------------


//function expression 
let add = function(num1, num2)
{
    return num1+num2;
}
let sum = add
let result = sum(5,6);
console.log(result);

//return type
let sub = function(num1, num2)
{
    return num1-num2;
}
let subresult = sub(3,2)
console.log(subresult)


//named function
function adding(a,b)
{
    console.log(a+b)
}
adding(5,5)

//anaonomous function
let anafun = function()
{
    console.log("i'm a ananymous function")
}
anafun()

//arrow function
let fatArrow = () => 
{
    console.log("i'm a arrow function");
    console.log("i'm fine")
}
fatArrow()

let fatArrow2 = (name) =>
    {    
        console.log(name)     
    }
fatArrow2("sathish")

