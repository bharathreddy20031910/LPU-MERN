import {createContext, useContext, useState} from 'react'


export const CartContext =createContext(null)

export const CartProvider =({children})=>{
    const [items,setItems] = useState([])
    return(
        <CartContext.Provider value={{items , setItems}}>
{children}
        </CartContext.Provider>
    )
}

export const useCart =()=>{
return useContext(CartContext)
}


export const useInc =()=>{
    return 
}
