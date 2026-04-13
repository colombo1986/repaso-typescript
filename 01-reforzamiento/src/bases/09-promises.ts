const myPromise = new Promise<number>((resolve,
                                       reject)=>{

        setTimeout(()=>{
        resolve(100);
        },2000);

    });

myPromise.then(
    (myMoneyIsBack)=>{
        console.log(`Dinero de vuelta ${myMoneyIsBack}`);
    }
).catch((reason)=>{
console.warn(reason);
})
.finally(()=>{
    console.log('La vida sigue');
});