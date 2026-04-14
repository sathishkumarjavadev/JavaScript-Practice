function add(a){
    return function(b){
        return function(c){
            console.log(a+b+c);
        }
    }
}
add(12)(12)(12)

let curry1 = add(100)
let curry2 = curry1(200)
curry2(200);