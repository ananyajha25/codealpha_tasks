const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    username: String,
    comment: String,
    postId: String
});

module.exports = mongoose.model("Comment", commentSchema);