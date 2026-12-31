const pr = new Promise((res,rej)=>{

    setTimeout(()=>{
        res("yes ji khana mil gya");
    },1000);
    rej("bhaggg bhai poloce agai");
})




pr.then((message)=>{
    console.log(message);
}).catch((message)=>{
    console.log(message);
})