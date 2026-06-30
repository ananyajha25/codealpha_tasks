const mongoose = require("mongoose");
const express = require("express");

const User = require("./models/User");
const Post = require("./models/Post");
const Comment = require("./models/Comment");

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/socialmedia")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", async (req, res) => {
const posts = await Post.find();
const users = await User.find();
const comments = await Comment.find();

res.render("home", {
    posts,
    users,
    comments
});


});

app.get("/login", (req, res) => {
res.render("login");
});

app.get("/register", (req, res) => {
res.render("register");
});

app.get("/posts", (req, res) => {
res.render("posts");
});
app.get("/comments", (req, res) => {
    res.render("comments");
});

app.post("/register", async (req, res) => {
const { username, email, password } = req.body;

const newUser = new User({
    username,
    email,
    password
});

await newUser.save();

res.send("User Registered Successfully");


});

app.post("/login", async (req, res) => {
const { email, password } = req.body;


const user = await User.findOne({
    email,
    password
});

if (user) {
    res.send("Login Successful");
} else {
    res.send("Invalid Email or Password");
}


});

app.post("/posts", async (req, res) => {
const { username, content } = req.body;


const newPost = new Post({
    username,
    content
});

await newPost.save();

res.send("Post Created Successfully");


});

app.post("/addpost", async (req, res) => {
await Post.create({
username: req.body.username,
content: req.body.content,
likes: 0
});


res.redirect("/");


});

app.post("/comments", async (req, res) => {
const { username, comment, postId } = req.body;


const newComment = new Comment({
    username,
    comment,
    postId
});

await newComment.save();

res.redirect("/");


});

app.get("/like/:id", async (req, res) => {
await Post.findByIdAndUpdate(
req.params.id,
{ $inc: { likes: 1 } }
);


res.redirect("/");


});

app.get("/follow/:id", async (req, res) => {
await User.findByIdAndUpdate(
req.params.id,
{ $inc: { followers: 1 } }
);


res.redirect("/");


});

app.get("/deletecomment/:id", async (req, res) => {
await Comment.findByIdAndDelete(req.params.id);


res.redirect("/");


});

app.get("/profile/:username", async (req, res) => {
const user = await User.findOne({
username: req.params.username
});


const posts = await Post.find({
    username: req.params.username
});

res.render("profile", {
    user,
    posts
});


});

app.get("/allposts", async (req, res) => {
const posts = await Post.find();
res.json(posts);
});

app.get("/allusers", async (req, res) => {
const users = await User.find();
res.json(users);
});

app.get("/allcomments", async (req, res) => {
const comments = await Comment.find();
res.json(comments);
});

app.listen(5000, () => {
console.log("Server running on port 5000");
});
