import React from 'react'
import { useState } from 'react'

const Text = () => {
    const [text,setText]=useState("")
  return (
    <>
    <button onClick={()=>setText(text)}>Click me</button>
      <input type="text" onInput={(e)=>setText(e.target.value)}/>
      <h1> you are typing this now {text}</h1>
    </>
  )
}

export default Text
