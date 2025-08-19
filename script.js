//Custom Calculator
let add = (a,b)=>{
    return a+b;
}

let sub = (a,b)=>{
    return a-b;
}

let mul = (a,b)=>{
    return a*b;
}

let calculate = function (fn,x,y){
            return fn(x,y);
}

let ans = [calculate(add,5,5), calculate(sub,5,5), calculate(mul,5,5)];
console.log(ans)