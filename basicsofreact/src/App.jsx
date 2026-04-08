import React from 'react'
import About from './components/About'
import Skills from './components/Skills'
import Home from './components/Home'
import "./App.css"
const App = () => {
  const obj ={
    name:"nandu",
    age:21,
    city:"P. Gannavaram"
  }
  return (
    <>
    <About obj={obj}/>
    
      
    </>
  )
}

export default App
