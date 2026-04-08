import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const ProtectedRouting = ({children}) => {

    const navigate = useNavigate()
    const isAuthenticated = false
    return isAuthenticated ? children : <Navigate to='/' replace/>
}

export default ProtectedRouting
