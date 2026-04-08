import React, { useRef } from 'react'

const Useref = () => {
    const ref=useRef()
    const handleClick=()=>{
        ref.current.focus()
    }
  return (
    <div>
      <input type='text'/>
      <button onClick={handleClick}>Focus</button>
    </div>
  )
}

export default Useref
