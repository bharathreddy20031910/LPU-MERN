import React from 'react'
import Cart from './Cart'
import { CartContext } from './context/CartAPI'
import { useContext } from 'react'

const ProductsCart = ({products}) => {
const {items,setItems} = useContext(CartContext)
console.log(items)
  return (
    <div>
      {
        products.map((product,index)=>{
return(
    <>
   <div key={index}>
    <h1>{product.name}-{product.price}</h1>
    <button onClick={()=>setItems([...items , {name:product.name,price:product.price,qty:product.qty}])}
      >Add to cart</button>
   </div>
    </>
)
        })
      }
      <Cart/>
    </div>
  )
}

export default ProductsCart
