import React,{useState,useRef} from 'react'

export default function UseRefHook() {
    const [count,setCount] = useState(0)
    const CountRef=useRef(count)
    const inputRef=useRef()

    const increase=()=>{
        setCount(count+1)
        CountRef.current=count+1;
        console.log(CountRef.current)
    }
    // const focus=()=>{
    //     inputRef.current.focus()
    //     inputRef.current.value=""
    // }
    const handleSubmit=(e)=>{
        e.preventDefault()
         inputRef.current.focus()
         let s=document.getElementById("pa")
            s.innerText=`hello ${inputRef.current.value}`
            console.log(inputRef.current.value)
            inputRef.current.value=""        
    }
  return (
    <div>

    <h1>{count}</h1>
    <button onClick={increase}>Increase</button>
    <input type="text" ref={inputRef} placeholder='enter name'/>
    <button onClick={handleSubmit}>submit</button>
    <p id="pa"></p>
    </div>
  )
}
