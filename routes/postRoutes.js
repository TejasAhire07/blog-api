const express = require("express");
const { createPost, getPosts, getPost, deletePost, updatePost } = require("../controllers/postController");
const router = express.Router();

router.post("/", createPost);
router.get("/", getPosts);
router.get("/:id", getPost);
router.delete("/:id", deletePost);
router.put("/:id", updatePost)

module.exports = router
