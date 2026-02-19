import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

const UseSearchParams = () => {
const [products,setProducts]=useState([])
const[searchParams,setSearchParams] = useSearchParams()


const price = Number(searchParams.get("price"))
const category = searchParams.get("category")

const fetchproducts = async ()=>{
const res = fetch(`https://dummyjson.com/products/category/${category}`)
const data = await  res.json()
setProducts(data)
   }

   const fetchproduct = async ()=>{
const res = fetch(`https://dummyjson.com/products/category/${category}`)
const data = await  res.json()
setProducts(data)
   }

useEffect(()=>{
   fetchproducts()
   fetchproduct()
},[category])

const filterPrice = products.filter(p=>p.price<=price)

  return (
    <div>
      {
        filterPrice.map((p)=>{
            return(
                <>
                <div key={p.id}>{p.title} - {p.category} -{p.price}</div>
            
                </>
            )
        })
      }
       <button onClick={()=>setSearchParams({ price:10, category:"beauty"})}>Beauty</button>
       <button onClick={()=>setSearchParams({price:1000,category:"tablets"})}>tablets</button>
       <button onClick={()=>setSearchParams({price:10,category:"laptops"})}>laptop</button>
         <button onClick={()=>setSearchParams({price:10,category:"smartphones"})}>mobiles</button>
    </div>
  )
}

export default UseSearchParams
