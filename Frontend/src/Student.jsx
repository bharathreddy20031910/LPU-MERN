import React from 'react'

const Student = () => {

    const handleClick=()=>{
        alert("Button clicked!")
    }

    const handleDClick =()=>{
        alert("Clicked 2 times")
    }
  return (
    <div>
      <button onClick={handleClick}>Click me</button>
      <button onDoubleClick={handleDClick}>Doubel C;lick</button>
  
    </div>
  )
}

export default Student

