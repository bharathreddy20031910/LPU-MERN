import React, { useEffect, useState } from 'react'

const Product = () => {

// const [users,setUsers]=useState([])
// useEffect(()=>{
//   fetch('').then(res=>res.json()).then((data)=>setUsers(data))
// },[])

const Products=[
  {id:1,name:"Bharath"},
    {id:2,name:"Bharath1"},
      {id:3,name:"Bharath2"},
        {id:4,name:"Bharath3"},
]

  return (
    <div>
      {
        Products.map((user)=>{
return(
  <>
  <div key={user.id}>
<Link to={`products/${user.id}`}>{user.name}</Link>
  </div>
  </>
)
        })
      }
    </div>
  )
}

export default Product
