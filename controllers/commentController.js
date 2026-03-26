const Comment = require("../models/commentModel")

//add comment
const addComment = async (req, res) => {
    const comment = await Comment.create(req.body)
    res.json(comment)
}

//get comment
const getComment = async (req,res) => {
    const comments = await Comment.find({postId: req.params.postId});
    res.json(comments)
}

module.exports = {
    addComment,
    getComment
}