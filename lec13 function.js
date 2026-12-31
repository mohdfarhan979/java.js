// console.log(a);

// function fun(){
//     console.log (a);
// var a = 8;
//     console.log(a);
// }
//fun();


function fun2(){
    console.log("i am inside function 2");
return function fun3(){

    console.log("i am inside function 3");
}

console.log("han ji bolo")

  fun3();

}
//fun2()


//closure.....for banking system

function CSBFS(balance){
    let bankBalance = balance;

    return {
        deposite:function(amount){
            bankBalance +=amount;
            console.log("your current amount is" + bankBalance)

        },

        withdrwal : function(amount){
            if(amount>bankBalance){
                console.log("insufficiant amount");
                return;
            }
            bankBalance -= amount;
            console.log("your remiang amount" + bankBalance);

        }


    }
}

acc = new CSBFS(100);
acc.deposite(20);
acc.withdrwal(20);
