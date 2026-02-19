import React from 'react'
import { CartContext } from './context/CartAPI'
import { useContext } from 'react'

const Cart = () => {
const {items , setItems} = useContext(CartContext)

const total = items.reduce((a,b)=>a+(b.price * b.qty),0)

const inc =(index)=>{
const update = [...items]
update[index].qty += 1
setItems(update)
}

const dec =(index)=>{
const update = [...items]
if(update[index].qty>=1){
  update[index].qty -= 1
}
setItems(update)
}

  const removeItem = (index) => {
    const updated = items.filter((_, i) => i !== index)
    setItems(updated)
  }
  return (
    <div>
    <h1>Cart Items</h1>
    {
        items.map((p,i)=>{
            return(
                <>
                <li key={i}>{p.name}-{p.price * p.qty}</li>
                <button onClick={()=>inc(i)}>Inc</button>
                {p.qty}
                  <button onClick={()=>dec(i)}>Dec</button>
                  <button onClick={()=>removeItem(i)}>Remove</button>
                </>
            )
        })
    }
    <h1>Total items :{items.length}</h1>
    <h2>total:{total}</h2>
    </div>
  )
}

export default Cart
