import express from 'express'
import {insertDatas} from '../controllers/crudControllers.js'

//http://localhost:5000/api/crud/insert



const routes = express.Router()
routes.post("/insert",insertDatas)


export default routes