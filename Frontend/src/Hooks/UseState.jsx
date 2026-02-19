import React, { useEffect, useState } from 'react'

const UseState = () => {
  //   const [count , setCount]= useState(0)
  //   const [type , setType]=useState("")
  //   const [quantity , setQuantity]= useState(1)

  //   const[showpassword , setShowpassword] = useState(false)
  //   const [inputpassword , setInputpassword] = useState("")
const [users , setUsers]=useState([])

useEffect(()=>{
fetch("https://jsonplaceholder.typicode.com/users")
.then(res =>res.json())
.then(data =>setUsers(data))

},[])
console.log(users)


  //   useEffect(()=>{
  //  if (count%2 === 0) {
  //   setType("EVEN")
  //  }
  //  else{
  //   setType("ODD")
  //  }
  //   },[count])

  //   const price = 300
  //   const total = price * quantity
   

    
  return (
    <div>
      <h1>UseState Examples</h1>
{/* 
      <button onClick={()=>setCount(count+1)} >Inc</button>
      <h1> count :{count}</h1>
      <button onClick={()=>setCount(count-1)} >Dec</button>
      <h1>type:{type}</h1>

      <button onClick={()=>setQuantity(q=>q+1)} >Inc Value</button>
      <h1>Price :{total}</h1>
          <button onClick={()=>setQuantity(q=>q-1)} >Inc Value</button> */}

{/* <input  type={showpassword?"text":"password"} placeholder='Enter your pass' value={inputpassword}  onChange={(e)=>setInputpassword(e.target.value)}/>
<button onClick={()=>setShowpassword((prev)=>!prev)}>{showpassword?"Wanna see":"No its privacy"}</button>
           */}

{
  users.map((user)=>{
return(
  <>
  <div key={user.id}>
    <h1>{user.name}</h1>
    <h2>{user.email}</h2>
  </div>
  </>
)
  })
}
    </div>
  )
}

export default UseState
