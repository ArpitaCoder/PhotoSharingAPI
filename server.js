const express=require('express');
const postRoutes=require("./src/routes/postRoutes");
const app= express();

app.use(express.json());

app.use("/api/post",postRoutes)

app.listen(3000,()=>{
    console.log("Server Listening on port 3000");
})
