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
postModel.create({
    postdata: "sare log kase ho",
    user: ""
})
 
})

app.listen (3000);