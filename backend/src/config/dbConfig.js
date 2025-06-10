const mongoose = require("mongoose")

const dbConfig = 'mongodb+srv://test:test@gamefinder.20gpunt.mongodb.net/game_finder?retryWrites=true&w=majority'
const connection = mongoose.connect(dbConfig, {})
module.exports = connection
