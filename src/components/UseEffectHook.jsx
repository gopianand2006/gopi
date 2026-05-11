import React,{useState,useEffect} from 'react'

export default function UseEffectHook() {
    const [count,setCount] = useState(0)

    useEffect(()=>{
        console.log("mounted");
    },[])

    useEffect(()=>{
        console.log(`count updated ${count}`);
    },[count])

    useEffect(()=>{
        let id= setInterval(()=>{
            console.log("interval running");
        },2000)
        return ()=>{
            clearInterval(id);
            console.log("interval cleared");    
        }
    })
    
  return (
    <div>
           <h1>{count}</h1>
    <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}
