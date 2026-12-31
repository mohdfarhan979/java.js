console.log("hello 1"); // call stack 1 pahle ye chale ga 


setTimeout(()=>{
    console.log("i am iside set time out")
},1000)  //last me ye chale ga
function fun(name){
    console.log("i am inside fun function")
    return `hello ${name} sir,test paper ka throda hint de diye`
}

for(let i = 0 ;i < n ;i ++){
setTimeout(()=>{
    console.log("i am iside set time out")
},1000)  //last me ye chale ga
}


function fun(name){
    console.log("i am inside fun function")
    return `hello ${name} sir,test paper ka throda hint de diye`
}


function call(name){
    let message = fun(name);
    console.log("i am inside fun function")
    
    console.log(message);
    
}



call("farhan"); //call stack 2 fir ye chale ga

console.log("aree sir kuch bta diye")