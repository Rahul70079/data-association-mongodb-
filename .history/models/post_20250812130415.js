const mongoose = require('mongoose');

const  = mongoose.Schema({
    username: String,
    email: String,
    age: Number,
    posts: Array
})
model.exports = mongoose.model('user', userSchema);
