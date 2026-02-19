import React from 'react'

const UseCallback1 =React.memo(({handleClick,name })=>{
    console.log("Child Clicked")
    console.log(name)
return(
    <>
<button onClick={handleClick}>Click</button>
<h2>{name}</h2>
    </>
)
})

// const UseCallback1 =({name})=>{
//     console.log(name)
//     return(
//         <>
//         <h1>{name}</h1>
//         </>
//     )
// }

export default UseCallback1
