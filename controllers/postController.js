
const Post = require("../models/postModel");

const createPost = async (req, res) => {
    const post = await Post.create(req.body);
    res.send(post)
};

const getPosts = async (req,res) => {
    const posts = await Post.find()
    res.json(posts)
}

const getPost = async(req, res) => {
    const post = await Post.findById(req.params.id)
    res.json(post)
}

const updatePost = async(req, res) =>{
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
    },{ returnDocument: 'after' })
    res.json(post)
};

const deletePost = async (req, res) => {
    await Post.findByIdAndDelete(req.params.id);
    res.json({message:"Post Deleted Sunccessfully"})
}

module.exports = {
    createPost,
    getPosts,
    getPost,
    updatePost,
    deletePost
}