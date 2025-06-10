require('dotenv').config()

const cors = require('cors')
const express = require("express")
const app = express()
const routes = require('./routes/routes')

require('./config/dbConfig')

app.use(cors());
app.use(express.json())
app.use(routes)

app.listen(3000, ()=>{
    console.log("port connected");
})