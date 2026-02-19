import React, { useEffect, useRef , useState} from 'react'
import { useNavigate } from 'react-router-dom'

const Useref = () => {
    const [count , setCount] = useState(0)
const ref = useRef(count)
const navigate = useNavigate()
// const inputRef = useRef(null)
// const scrollTo = useRef(null)

// const scroll =()=>{
//   scrollTo.current.scrollIntoView({behavior:"smooth"})
// }
// useEffect(()=>{
//   inputRef.current.focus()
// },[])
// ref.current++
useEffect(()=>{
    ref.current = count
},[count])

// console.log(1+2)

  //  const inc =()=>{
  //   ref.current ++
  //   setCount(count+1)
  //  }

  return (
    <div>
      <h1>Use Ref</h1>
         <h1>Count:{count}</h1>
        <h1>Prev:{ref.current}</h1>
      <button onClick={()=>setCount(count+1)}> Inc</button>

{/*}
      <input type="text " ref={inputRef} placeholder='Enter email' />
      {/* <button onClick={()=>setCount(count+1)}>ADD TO CART </button> */}
      <button onClick={scroll}> Scrolldown ContactUs</button>

      <h1 ref={scrollTo} style={{marginTop:"2000px"}}>Contact Form</h1>
     <button onClick={()=>navigate('/useref')}>Navigate</button>
    </div> 

  )
}

export default Useref
