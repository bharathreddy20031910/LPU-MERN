import React, { useState } from 'react'

const Login2 = () => {
const [formData,setFormData]=useState({
  email:"",
  password:""
})

const handleSubmit =(e)=>{
e.preventDefault()
console.log("Form submitted")
localStorage.setItem("user",JSON.stringify(formData))
}


const handleChange =(e)=>{
  setFormData({
    ...formData,
    [e.target.name]:e.target.value
  })
}
  return (
    <div>
<h1>Login Form</h1>
<label >Email:</label>
    <input type='text'  placeholder='email' name="email" onChange={handleChange} required/>
    <br/>
    <label htmlFor="">Password</label>
    <input type='password' placeholder='password' name="password" onChange={handleChange} required/>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login2
