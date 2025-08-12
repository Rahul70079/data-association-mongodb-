const express = require('express');
const app = express();
const userModel = require("./models/user");
const postModel = require("./models/post");

app.get("/", function (req, res) {
    res.send("hlo");
})

app.get("/create", async function (req, res) {
})

app.get("/post/create", async function (req, res) {
    let post = await postModel.create({
   postdata: "sare log kase ho",
    user: "689b0358b574012cb2060c5a"
})

let user = await userModel.findOne({_id: "689b0358b574012cb2060c5a"});
user.posts.push(post._id);
await user.save();
res.send(post);

res.send(post);
 
})

app.listen (3000);