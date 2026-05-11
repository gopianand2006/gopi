import React, { useState, useRef } from 'react'

export default function ReactForm() {

  const [name, setName] = useState("")
  const emp = useRef()
  const [age, setAge] = useState("")

  const [FormInputs, setForms] = useState({
    name: "",
    age: ""
  })

  function submit() {
    console.log(emp.current.value)
  }

  function submited(e) {
    setForms({
      ...FormInputs,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e){
    e.preventDefault()
    console.log(age)
  }

  return (
    <div>

      {/* useState example */}
      <input 
        type="text" 
        value={name} 
        onChange={(e)=>setName(e.target.value)} 
      />
      <p>hello {name}</p>


      {/* useRef example */}
      <input type="text" ref={emp} />
      <button onClick={submit}>Get Ref Value</button>


      {/* Form example */}
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          onChange={(e)=>setAge(e.target.value)} 
        />
        <button type="submit">submit</button>
      </form>
      <p>age is {age}</p>


      {/* Multiple inputs using one state */}
      <input 
        type="text" 
        name="name" 
        onChange={submited}
      />

      <input 
        type="text" 
        name="age" 
        onChange={submited}
      />

      <p>name is {FormInputs.name} and age is {FormInputs.age}</p>

    </div>
  )
}