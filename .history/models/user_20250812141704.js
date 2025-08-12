const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testingthedatabase');
const userSchema = mongoose.Schema({
    username: String,
    email: String,
    age: Number,
    posts: [ru60mkkfdl, swecr56olk]
});
module.exports = mongoose.model('user', userSchema);
