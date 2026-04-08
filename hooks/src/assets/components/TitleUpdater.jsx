import React, { useEffect, useState } from 'react'

const TitleUpdater = () => {
    const [title,setTitle]=useState("")
    const handleClick=(e)=>{
        setTitle(e.target.value)
    }
    useEffect(()=>{
        document.title=`${title|| "dummy"}`
    })
  return (
    <>
      <input type='text' onChange={handleClick}/>
    </>
  )
}

export default TitleUpdater
