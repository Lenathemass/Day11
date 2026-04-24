import mongoose from 'mongoose'

const crudSchema = new mongoose.Schema({
    userName: String,
    email:String,
    mobile:Number,
    age:Number,
    createdBy:{type:String,default:"Admin"},
    updatedBy:{type:String,default:"Admin"}


},{timestamps:true})

const curdModel = Mongoose.model("registerData",crudSchema)

export default curdModel