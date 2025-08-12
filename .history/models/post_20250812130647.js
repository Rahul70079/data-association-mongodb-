const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
    postdate: String,
    user: String,
    date: {
        type: Date,
        default: Date.n
    }
})
model.exports = mongoose.model('user', postSchema);
