const express = require('express');
const app = express();
const userModel = require("./models/user");
const postModel = require("./models/post");

app.get("/", function (req, res) {
    res.send("hlo");
})

app.post("/create", function (req, res) {
    res.send("create")
})

app.listen (3000);