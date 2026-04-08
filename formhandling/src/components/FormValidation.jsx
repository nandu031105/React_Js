import React from 'react'
import { useState } from 'react'

const FormValidation = () => {
    const [email,setEmail]=useState("")
    const [error,setError]=useState("")
    const [password,setPassword]=useState("")
    function validate(){
        if(!email.includes('@')){
            setError("entervalid email address")
            return false
        }
        if(password.length<5){
            setError("invalid")
            return false
        }
        setError("")
        return true
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        if(validate()){
            alert(`hello ${email}`)
        }
    }
  return (
    <>
     <form onSubmit={handleSubmit}>
        <input type="text" placeholder='enter emailId' onChange={(e)=>setEmail(e.target.value)}/> 
        <input type="text" placeholder='enter password' onChange={(e)=>setPassword(e.target.value)}/>
        {error && <p style={{color:"red"}}>{error}</p>}
        <button type='submit'>Submit</button>
        </form> 
    </>
  )
}

export default FormValidation
