const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
    postdate: String,
    
})
model.exports = mongoose.model('user', postSchema);
