const express = require("express");
const { addComment, getComment } = require("../controllers/commentController");
const router = express.Router();

router.post("/", addComment);
router.get("/:postId", getComment)

module.exports = router