const express = require('express');
const app = express();
const userModel = require("./models")

app.get("/", function (req, res) {
    res.send("hlo");
})

app.listen (3000);