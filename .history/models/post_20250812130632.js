const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
    postdate: String,
    user: String,
    date: {
        type: Date,
        
    }
})
model.exports = mongoose.model('user', postSchema);
