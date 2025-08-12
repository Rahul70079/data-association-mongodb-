const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
    username: String,
    email: String,
    age: Number,
    posts: Array
})
model.exports = mongoose.model('user', postSchema);
