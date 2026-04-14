function f1() {
    console.log("first");
}
function f2() {
    console.log("second");
}
function f3() {
    console.log("third");
}
function f4() {
    console.log("fourth");
}
f1();
f2();
setTimeout(f2, 4000);
f3();
setTimeout(f3, 2000)
f4();
