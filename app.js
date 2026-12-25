function getData(){
    return new Promise((resolve, reject)=>{
         setTimeout(()=>{
             resolve("data")
         }),20000
    })
}

getData().then((arr)=>{
    console.log(arr);
    
});

//Promise-это обьект который помогает подождать долгую задачу и получить ее результат позже
//Pending-статус в процессе 

