const express = require('express');
const app = express();
const userModel = require("./models/user");
const postModel = require("./models/po")

app.get("/", function (req, res) {
    res.send("hlo");
})

app.listen (3000);