import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
const Login = () => {
    const {auth,setAuth}=useContext(AuthContext)
    const handleClick1=()=>{
        setAuth(auth===false?true:false)
    }
  return (
    <div>
      <h1>Login</h1>
      <button onClick={handleClick1}>Login</button>
    </div>
  )
}
export default Login
