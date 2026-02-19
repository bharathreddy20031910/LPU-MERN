import React, { useState } from 'react'

const Login = () => {
const [data , setData] = useState({
    email:"",
    pass:""
})

const handleChange = (e)=>{
    setData({
        ...data,
        [e.target.name]:e.target.value
    })
}
const handleSubmit =(e)=>{
    e.preventDefault()
    // console.log(data)
    localStorage.setItem("user",
        JSON.stringify(data)
    )
}

const sdata = JSON.parse(localStorage.getItem("user"))
console.log(sdata)
  return (
    <div>
      <h1>Login Form</h1>
      <form onSubmit={handleSubmit}>
         <input type="email" name="email" id="" placeholder='Type user Id' onChange={handleChange}  required/>

      <input type='password'  name='pass' placeholder='enter password' onChange={handleChange} required/><br/>
      <button  >Submit</button>
      </form>
     
    </div>
  )
}

export default Login
