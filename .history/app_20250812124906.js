const express = require('express');
const app = express();

app.get("/", function (req, res) {
    res.sendFile("hlo");
})

app.listen (3000);