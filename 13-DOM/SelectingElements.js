//selecting , manipulating , traversing elements
console.log({ document });
console.log(document.body);

let heading = document.getElementsByTagName("h1");
console.log(heading);
let para1 = document.getElementsByClassName("para1");
console.log(para1);
let uniqpara = document.getElementById("uniq-para");
console.log(uniqpara);
