const mongoose = require('mongoose');

// Database connect
mongoose.connect('mongodb://127.0.0.1:27017/testingthedatabase');

// Schema define
const userSchema = mongoose.Schema({
    username: String,
    email: String,
    age: Number,
    posts: Array
});

module.exports = mongoose.model('user', userSchema);
