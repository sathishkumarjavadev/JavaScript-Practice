let button1 = document.getElementById("listener");
button1.addEventListener("click", function(){
    console.log("First listener");
})
button1.addEventListener("click", function(){
    console.log("second listener");
})
button1.addEventListener("click", function(){
    console.log("third listener");
})

function firstHandler(){
    console.log("first handler");
}
function secondHandler(){
    console.log("second handler");
}
