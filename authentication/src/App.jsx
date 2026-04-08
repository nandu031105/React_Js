import React, { useContext } from 'react'
import BrowserRouter,{Routes,Route} from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import { AuthContext } from './context/AuthContext'
import ProtectedRouting from './context/ProtectedRoute'
const App = () => {
  const {auth}=useContext(AuthContext)
  return (
  <BrowserRouter>
  <Routes>
    {/* <Route path="/" element={auth === false?<Login/>:<Dashboard/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/dashboard" element={<Dashboard/>}/> */}
    <Route path='/' element={<Login/>}/>
    <Route path='/dashboard' element={
      <ProtectedRoute>
        <Dashboard/>
      </ProtectedRoute>}/>
    

      </Routes></BrowserRouter>
  )
}

export default App
