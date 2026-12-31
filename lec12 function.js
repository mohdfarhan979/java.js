//normall function
funName();

function funName(){
    console.log("i am in side function normal")
}

//function expression
let funName2 = function(){
    console.log("i am inside annonymous");
} 
funName2();

//arrow function
let funName3 = ()=>{
    console.log("i am inside arrow function");

}
funName3();

//function3 multipple chije return karskte hai  array objct vallue return karskte hai
function opration(a,b){
    return [a+b,a-b,a*b];
}

// let [x,y,z] = opration(5,3);
// console.log(x);
// console.log(y);
// console.log(z);


function add(...lis){
    let sum = 0;
    for(let x of lis) sum += x;
    return sum;
}
let arr = [2,3,4,5,6,7,8,53,54,34,65,65]
console.log(add(...arr));


//4
function fun(){
    return ()=>{"hello bhai"};
}
arr = fun()
console.log(typeof arr);
console.log(arr)


function papa__ji(child){
    console.log("yes");
    child();
    console.log("no")
}

let chillar = ()=>{console.log("i am child")}
papa__ji(chillar)



let obj = {
    name : "push ji",
    greet : function(name){
        return `hello goodmorning ${this.name = name} did`;
    }
}

console.log (obj.greet("kalin bhaiya"))
console.log(obj.name);



