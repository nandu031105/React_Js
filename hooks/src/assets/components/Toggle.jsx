import React, { useState } from 'react'

const Toggle = () => {
    const [toggle,setToggle]=useState(true)
  return (
    <>
      <button onClick={()=>setToggle(!toggle)}> {toggle?"Show":"Hide"}</button>
      {toggle?"":"visible content"}
    </>
  )
}

export default Toggle
