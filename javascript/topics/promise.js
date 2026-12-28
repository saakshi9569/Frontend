let order = new Promise((resolve, reject)=> {
    // let foodReady = true;
    let foodReady = false;
    if(foodReady){
        resolve("food delivered successfully");
    }else{
        reject("order cancelled");
    }
});

order.then((result)=>{
    console.log(result);
}).catch((error)=>{
    console.log(error);
}).finally(()=> {
    console.log("order process completed");
})

/**
 * 
 * 
in case of true
 food delivered successfully
order process completed
--------------
in case of false
order cancelled
order process completed
 */

