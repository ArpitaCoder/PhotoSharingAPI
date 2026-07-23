// CRUD operations
const Post=require('../models/postModel')
// Return all Posts
const getPosts=async(req,res,next)=>{
    try{
        const posts=await Post.find();
        res.json(posts);
    }catch(err){
        next(err);
    }
} 

// Return a single Post
const getPostById=async(req,res,next)=>{
    try{
        const post = Post.findById(res.params.id);
        if(!post){
            res.status(404);
            throw new Error("Post is not Available")
        }
        res.json(post);
    }catch(err){
        next(err);
    }
    
}
// Create a Post
const createPost= async (req,res,next)=>{
    try{
        const posts=await Post.create({caption: req.body.caption});
        res.status(201).json(newPost);
    }catch(err){
        next(err);
    }
}
// Update a Post

const updatePost=async(req,res,next)=>{
    try{
        const updatedPost=Post.findByIdAndUpdate(req.params.id,req.body,{new:true})
        res.json(updatedPost)
    }catch(err){
        next(err);
    }

}
// Delete a Post

const deletePost=(req,res,next)=>{
    try{
        const deletePost=Post.findByIdAndDelete(req.params.id);
        res.json({message:"Post deleted"});
    }catch(err){
        next(err);
    }
}

module.exports={
    getPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
}