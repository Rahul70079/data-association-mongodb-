const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
    postdate: String,
    user: String,
    date: {
        type: Date,
        default: Date.now
    }
})
m.exports = mongoose.model('post', postSchema);
