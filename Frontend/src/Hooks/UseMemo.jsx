import React, { useMemo, useState } from 'react'

const UseMemo = () => {
    const [count , setCount] = useState(0)
    const [text , setText] = useState("")
const doublec = useMemo(()=>{
    console.log("count Double")
    return count*2
},[count])

  return (
    <div>
        <h1>{count}</h1>
        <h2>{doublec}</h2>
      <button onClick={()=>setCount(count+1)}>Inc</button>

      <input type='text' placeholder='type' onChange={(e)=>setText(e.target.value)}/>
    </div>
  )
}

export default UseMemo
