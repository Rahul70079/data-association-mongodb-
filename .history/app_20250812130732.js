const express = require('express');
const app = express();


app.get("/", function (req, res) {
    res.send("hlo");
})

app.listen (3000);