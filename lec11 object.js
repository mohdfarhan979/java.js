 obj = {
     name : "coding seekho",
     age : 25,

     contact :12345678910, 
   address : {
       city : "lucknow",
        pincode : "22222"

   }
 }  
// console.log(obj.name);
//console.log(obj["name"]);

// [12,8,2,3,3,4,4,5]
// //loop over the object
// for(let item of obj.item()){
//     console.log (item.key())
//     console.log(item.value())

//}
// for(let x in obj){
//     console.log(x);
//     console.log(obj[x]);
// }



//copy 
//method 2

// obj2 = {...obj}
// obj2.name = "coding seekho sab ka sathi",
// obj2.age = 1000;
// obj2.address = {city : "pune",pincode  : 33333}

// obj2 = Object.assign({},obj);


// obj2.name = "coding seekho sab ka sathi",
// obj2.age = 1000;
// obj2.address.city = "pune";
// obj2.name = "coding seekho sab ka sathi",
// obj2.age = 1000;
// obj2.address.city = "pune";

// obj2 = {...Object.entries(obj)}
// obj2['3']['1'].city="pune";
// console.log(obj)
// console.log(obj2)


// //method
// obj = Object.clone(obj)
// console.log(obj)
// obj2.age = 1000;
// obj2.address.city = "pune";
// console.log(obj2)



//deep copy
//method1
// obj2 = structuredClone(obj);
//  obj2.name = "coding seekho sab ka sathi",
//  obj2.age = 1000;
// obj2.address.city = "pune";

// console.log(obj);
//console.log(obj2);



//method2
arr = [1,2,3,4,4]

//3console.log(JSON.stringify(arr));
//obj2 = new Object(JSON.stringify(obj))
obj2 = JSON.parse(JSON.stringify(arr))
console.log(obj);
console.log(typeof obj2);
//methode fumction ke sath hota hai......
