const express = require ("express")
const cors = require ("cors")

const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const userRouter = require("./routes/userroutes")
const app = express()

app.use(cors())
app.use(express.json())

console.log("outside try")
app.use("/api/users", userRouter)

app.listen(5001,()=>{
    console.log("Server is running on port 5000")
    console.log("success")
})