import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
const Dashboard = () => {
    const {auth,setAuth}=useContext(AuthContext)
    const handleClick=()=>{
        setAuth(auth===true? false:true)
    }
  return (
    <div>
      <h1>Dashboard</h1>
       <button onClick={handleClick}>Logout</button>
       </div>
  )
}
export default Dashboard
