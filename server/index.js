import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import crudRoute from './routes/crudRoutes.js'
import connectDb from './config/db.js'
dotenv.config()
const app = express()
connectDb()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 3000
app.use("/api/crud",crudRoute)

app.listen(PORT,()=>{

    console.log(`server connected http://localhost:${PORT}`);
})

//http://localhost:5000/api/crud



