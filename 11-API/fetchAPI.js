//fetch method will returm the promise
fetch("https://fakestoreapi.com/users")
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