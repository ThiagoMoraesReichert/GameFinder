const mongoose = require('mongoose')

const userDataSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    gameList: [{ type: Number }]
}, {
    collection: 'user'
});

module.exports = mongoose.model('user', userDataSchema)