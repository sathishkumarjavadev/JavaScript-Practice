//fetch method will returm the promise
fetch("https://fakestoreapi.com/users/1")
  .then((response) => {
    if(!response.ok){
        throw new Error("Data Not found");
    }
    else{
        //console.log(response.ok);//it will throw true or false
        return response.json();   
    }
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error)=>{
    console.log(error.message);
})

async function fetchData(){
    try{
        let response = await fetch("https://fakestoreapi.com/users")
        if(!response.ok){
            throw new Error("data not found")
        }
        else{
            let data = await response.json()
            console.log(data)
        }
    }
    catch(error){
        console.log(error.message);
    }
}