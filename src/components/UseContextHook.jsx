import { UserContext,ThemeContext,NameContext } from "../UserContext";
import { useContext } from "react";

import React from 'react'

function UseContextHook() {
    const user =useContext(UserContext)
    const [theme,setTheme]=useContext(ThemeContext)
    const [name,setName]=useContext(NameContext)
  return (
   <div style={{backgroundColor: theme === "dark" ? "#000000" : "#ffffff",color: theme === "dark" ? "#ffffff" : "#000000"}}>
    <h1>hello {user} </h1>

    <button onClick={() => setTheme("light")}>light mode </button>
    <button onClick={() => setTheme("dark")}>dark mode</button>

    {name?(
      <>
      <h1>hello {name}</h1>
      <button onClick={() => setName(null)}>logout</button>
      </> ): (<>
      
      <button onClick={() => setName("John")}>login</button>
      </> )}
   
   </div>
  )
}

export default UseContextHook



