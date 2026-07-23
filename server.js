const express=require('express');
require('dotenv').config();
const postRoutes=require("./src/routes/postRoutes");
const logger=require("./src/middleware/logger");
const errorHandle=require("./src/middleware/errorHandler");
const connectDB = require("./src/config/db")
connectDB();
const app= express();

// Inbuilt Middleware
app.use(express.json());

// Add middleware on top always
// Application-level Middleware
app.use(logger);

app.use("/api/post",postRoutes)
// Error Handling middleware always at the end
app.use(errorHandle);

app.listen(3000,()=>{
    console.log("Server Listening on port 3000");
})
