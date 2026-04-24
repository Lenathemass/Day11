
import curdModel from "../model/crudModels.js";


export const insertDatas = async(req,res)=>{
  try{
    const{userName,email,mobile,age} = req.body
    const insertData = await curdModel.create({userName,email,mobile,age})
    res.status(201).json({msg:"Successfully Added Your Data"})
  }catch(error){
    console.log('Error,error');
    res.status(500).json({msg:error})
  }
}