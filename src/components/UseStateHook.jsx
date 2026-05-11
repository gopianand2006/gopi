
import React, {useState} from 'react'
import Input from '@mui/material/Input' 
export default function UseStateHook() {
   const [count,setCount] = useState(0)
   const [name,setName] = useState("")
   

  return (
    <div>
      <h1>{count}</h1>
    <button onClick={() => setCount(count + 1)}>Increment</button>
    <Input 
    type='text'
    placeholder='enter name'
    onClick={(e)=>setName(e.target.value)}
    >
    </Input>

    <h1>hello {name}  </h1>

    </div>
  )
}
