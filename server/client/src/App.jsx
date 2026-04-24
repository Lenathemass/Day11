import React, { useState } from 'react'
import axios from 'axios'

const App = () => {

const[formValues,setformValues] = useState({userName:"",email:"",mobile:"",age:""})
const handlechange = (e)=>{
  setformValues({...formValues,[e.target.name]e.target.value})

}

const handleSubmit = async (e)=>{

  e.preventDefault()
  try{
    const dataInsert = await axios.post("http://localhost:5000/api/crud/insert",formValues)
      // console.log(dataInsert);
      alert(dataInsert.data.msg)

  }catch(error){
    console.log('Error',error.response.data.message);
  }
  
}
  return (
    <>
    <form onSubmit={handleSubmit}>
      <input type="text" name="userName" value ={formValues.userName} placeholder='Enter Your Name' onChange={handlechange}/>
      <input type="email" name="email" value ={formValues.email} placeholder='Enter Your email' onChange={handlechange}/>
      <input type="tel" name="mobile" value ={formValues.number} placeholder='Enter Your mobile' onChange={handlechange}/>
      <input type="number" name="age" value ={formValues.age} placeholder='Enter Your age' onChange={handlechange}/>
      <input type="submit" value ={register}/>
    </form>
    </>
  )
}

export default App
