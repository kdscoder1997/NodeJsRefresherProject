const express = require("express")
const app = express()
const dotenv = require("dotenv")
const ConnectDB = require("./connectDB/connectdb")
const errorHandler = require("./Middlewares/errorHandler")
const notFound = require("./Middlewares/notFound")
dotenv.config()

const PORT = process.env.PORT || 3001

app.use(express.json())     // to get access of json data in request body 

app.get("/", (req, res) => {
    res.end("HomePage")
})

app.use(notFound)
app.use(errorHandler)


const start = async () => {
    try {
        // console.log(await ConnectDB())
        await ConnectDB()
        app.listen(PORT, () => {
            console.log("Server is listening on port", PORT, "...")
        })
    }
    catch (error) {
        console.log(error);
    }
}
start()