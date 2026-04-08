import React, { useMemo, useState } from 'react'

const UseMemo = () => {
    const [count,setCount]=useState(0)
    const [dec,setDec]=useState(0)

    const expensiveValue=useMemo(()=>{
        console.log("calculating...")
        return count*2
    },[count])
  return (
    <>
      <h1>Count:{count}</h1>
      <h2>dec:{dec}</h2>
      <h3>expensive Value:{expensiveValue}</h3>
      <button onClick={()=>setCount(count+1)}>Increment</button>
       <button onClick={()=>setDec(dec-1)}>Decrement</button>
    </>
  )
}

export default UseMemo
