const mongoose = require('mongoose');

const post = mongoose.Schema({
    username: String,
    email: String,
    age: Number,
    posts: Array
})
model.exports = mongoose.model('user', userSchema);
