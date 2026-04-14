function function1()
{
    console.log("higher order function 1")
}
function function2()
{
    console.log("higher order function 2")
}
function1(function1())
function2(function2())
function1(function2())
function2(function1())