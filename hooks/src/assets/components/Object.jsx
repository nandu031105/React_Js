import React, { useState } from 'react'

const Object = () => {
    const [obj,setobj]=useState({name:"Nandu",age:29})
    const [newOb,setOb]=useState({})
        const handleClick = (e)=>{
            setobj({...obj,[key]:value})
    
        }
  return (
    <>
    {obj.name}<br></br>
    {obj.age}<br></br>
    {/* {obj.city?obj.city:""} */}
    <button onClick={handleClick}>add city properties</button>
      <input type="Text" onChange={(e)=>setOb(e.target.value)}/>
    </>
  )
}

export default Object
