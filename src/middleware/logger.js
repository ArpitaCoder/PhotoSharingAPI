const logger=(req,res,next)=>{
    // Get current time
    const time=new Date().toLocaleDateString();

    // Keep a track of method(GET/POST/PUT/PATCH/DELETE)
    const method = req.method;//Tells which method is being used
   
    // Exact Path on which user is sending the request
    const url=req.url;

    console.log(`${time} Method: ${method} URL${url}`);
    next();
}

module.exports=logger;