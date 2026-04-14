//advanced version of promise is async await, it looks like try and catch block
let newPromise = new Promise((fullfilled, failure)=>{
    let datareceived = false;
    if(datareceived)
    {
        fullfilled("data fetched successfully");
    }
    else
    {
        failure("data not found");
        throw new Error("search proper data");
    }
})

async function executePromise()
{
try{

    let message = await newPromise
    let newMessage = await newPromise
    console.log(message);
    console.log(`next message: ${newMessage}`);
}
catch(error){
    console.log(error.message);
}
finally{
    console.log("end");
}
}
executePromise();
console.log("Last");