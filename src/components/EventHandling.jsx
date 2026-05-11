import React,{useState} from 'react'

export default function EventHandling() {
    const [name,setName]=useState("John Doe")
    const [age,setAge]=useState()
    const [FormInputs,setForms]=useState({})
    function show() {
        alert("Button Clicked")
    }
    function data(n){
        alert(n)
    }
    function out(e) {
        
        setAge(e.target.value)
    }

  return (
    <div>
        <button onClick={show}>click</button>
        <p onClick={()=>setName("varun")}>hello {name}</p>
        <button onClick={data("bye bye")}>data</button>
        <input type="text" onChange={out} />
        <p>age is {age}</p> 
        <input type="text" onChange={(e) => setAge(e.target.value)} />

        <input type="text" id="name" onChange={(e)=>setForms({...FormInputs,name:e.target.value})}/>
        <input type="text" id="age" onChange={(e)=>setForms({...FormInputs,age:e.target.value})}/>
        <p>name is {FormInputs.name} and age is {FormInputs.age}</p>
    </div>
  )
}
