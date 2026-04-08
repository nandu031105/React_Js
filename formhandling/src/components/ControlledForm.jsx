import React from 'react'
import { useState } from 'react'

const ControlledForm = () => {
    const [form,setForm]=useState({
        email:" ",
        password:" "
    })
    const [newData,setNewdata]=useState({
        email:"",
        password:""
    }

    )
    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        setNewdata(form)
        console.log(form)
    }
    return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder='enter emailId...' name='email' value={form.email} onChange={handleChange}/>
        <input type="password" placeholder='enter your password.. ' name='password' value={form.password} onChange={handleChange}/>
        <button type='submit'>LOGIN</button>
      </form>
      <div>
        <h1>{newData.email}</h1>
        <h1>{newData.password}</h1>
      </div>
    </>
  )
}

export default ControlledForm
