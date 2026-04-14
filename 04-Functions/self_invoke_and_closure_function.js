//normal function
function normalFun() {
  console.log("im nonrmal funcction");
}
normalFun();
normalFun();

//self invoke function
(function () {
  console.log("self invoke function");
})();

(function (age) {
  console.log(age);
})(12);

//closure --> accessing outer function variable in inner function
function outerfunction() {
  let outervariable = "im from outer scope";
  function innerfunction() {
    console.log(outervariable);
  }
  return innerfunction;
}

let innerfun = outerfunction();
innerfun();
