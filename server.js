const express=require('express');
const app= express();

app.get("/",(req,res)=>{
    res.send("Welcome to photo sharing API");
})

app.listen(3000,()=>{
    console.log("Server Listening on port 3000");
})