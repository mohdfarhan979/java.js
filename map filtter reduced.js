   //let arr = [23,34,56]
  // arr.map((value)=>{
   // console.log(value)
    
  // })

//console.log(arr)

//let arr =[23,45,67]
 //let a = arr . map((value)=>{
    //console.log(value);
   // return value +1
    
//}
//)
//console.log(a);

let arr = [23,45,67]
 let a = arr . map((value,index,array)=>{
    //console.log(value,index,array);
    return value +1
    
}
)
//console.log(a);
//array filter method
let arr2 = [23,45,67,0,2,8,4]
let a2=arr2.filter((a)=>{
    return a<10
}
)
//console.log(a2);

//array reduce method
let arr3 = [1,2,3,4,5,6]
let newarr3=arr3.reduce((h1,h2)=>{
    return h1 + h2
}
)
console.log(newarr3);

