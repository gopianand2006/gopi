import React ,{useState,useCallback} from 'react'
import Button from './Button'

export default function UseCallbackHook() {
    const [count,setCount] = useState(0)

    const increment=useCallback(()=>{
        setCount(count + 1)
    },[count])
  return (
    <div>
        <h1>{count}</h1>
        <Button one={increment} />
    </div>
  )
}
