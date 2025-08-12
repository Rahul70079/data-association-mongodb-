const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
    postdate: String,
    user: String,
    date: {
        type: D
    }
})
model.exports = mongoose.model('user', postSchema);
