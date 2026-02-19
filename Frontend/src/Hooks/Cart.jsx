import React, { useState } from 'react'

const Cart = () => {

    const [cart,setCart] = useState([])

    const products = {
        name:"Producys",
        price:200
    }

    const addCart =()=>{
        setCart(prev => [...prev,products])
    }
    const removeCart =()=>{
        setCart(prev => prev.slice(0,-1))
    }

  return (
    <div>
        <h1> price :{products.name}</h1>
      <h1> price :{products.price}</h1>
      <button onClick={addCart}>add</button>
 <h1>Cart items :{cart.length}</h1>

      {
        cart.map((p,i)=>{
            <li key={i}>{p.name}</li>
        })
      }
    </div>
  )
}

export default Cart
