import React, { Children, useState } from 'react'
import { themeContext } from './themeContext'
const ThemeProvider = ({children}) => {
    const [theme,setTheme]=useState("dark")
  return (
    <div>
      <themeContext.Provider value={{theme,setTheme}}>
        {children}
      </themeContext.Provider>
    </div>
  )
}

export default ThemeProvider
