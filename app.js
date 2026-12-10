import express from 'express';
const server=express();
const PORT=3000;



server.get('/',(req,res)=>{
    res.send("CI CD");
})
server.listen(PORT,()=>{
    console.log("Server started !!");
    
});