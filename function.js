function foo1(){
    let a = 6;
    let b = 8;
    let result = a + b;

    return result;
}

const foo2 = function() {
    let c = 5;
    let d = 7;
    let result2 = c * d;

    return result2;
}

const foo3 = () => {
    let e = 10;
    let bool;
    if(e >= 10)
        bool = true;
    else
        bool = false;

    return bool;
}

console.log(foo1());
console.log(foo2());
console.log(foo3());