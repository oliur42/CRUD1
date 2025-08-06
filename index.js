import express from "express"
import dotenv from "dotenv"
import { router } from "./routers/tablerRouters.js"
import { tableConnect } from "./config/tableConnect.js"
dotenv.config()
const app=express()
const port=process.env.PORT 
app.use(express.json())
app.use("/api/v1",router)
tableConnect()
app.listen(port,()=>{
    console.log(`server is running port :${port}`)
})