// generator function
function* generatorfunction()
{
    yield 1
    yield 2
    yield 3
}
let gf = generatorfunction()
for(let val of gf)
{
    console.log(val);
    
}

