import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const ProtectedRouting = ({children}) => {

    const navigate = useNavigate()
    const auth = false
    return auth ? children : <Navigate to='/' replace/>
}

export default ProtectedRouting
