import React, { useState } from 'react'

const List = () => {
    const [list,setList]=useState(["Anu","Lahi","Nandu",'Teju',"Mona"])
    const [newList,setnewList]=useState("")
    const handleClick=()=>
        setList([...list,newList])
  return (
    <>
      <ul>
        {list.map((item)=>(
            <li>{item}</li>
        ))}
        <button onClick={handleClick}>add name</button>
        <input type="Text" onInput={(e)=>setnewList(e.target.value)}/>
      </ul>
    </>
  )
}

export default List
