const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
    postdate: String,
    user: String,
    date: {
        
    }
})
model.exports = mongoose.model('user', postSchema);
