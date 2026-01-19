function getName()
{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("deepika")
        },3000)
    })
}
async function run(){
    const name=await getName()
    console.log(name)
}
run()