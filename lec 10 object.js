//1.literals
obj = {
    name: "coding seekho",
    age : 24,
    id :101,
    address : {
        city : "delhi",
        pincode : "22222"

    }
}

//console.log( typeof obj.age);
//console.log(obj.age);

//2.object constructor
obj2 = new Object();
obj2.name = "ujawal"
//console.log(typeof obj2);
//console.log(obj2.name)

//3.functions
function student(name,age){
    this.name = name;
    this.age = age;

    //console.log(this.name);
    //console.log(this.age);


}

st = new student("chintu",1000);
//console.log(typeof st);
//console.log(st);



 
let obj3 = {
    name : "pushpa ji",
    age : 24,
    address : {
    city : "lucknow",
    pincode :"100"

    }

}
console.log(obj3);
//delete obj3.name;
//console.log(obj3);