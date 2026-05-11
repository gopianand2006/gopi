import React from 'react'
import { useForm } from 'react-hook-form'
export default function ReactForms() {
    const { register,handlesubmit }=useForm()

    function onSubmit(data) {
        console.log(data)
        
    }
  return (
    <div>
         <form onSubmit={handlesubmit(onSubmit)}>
        <input {...register("name")} placeholder="Name" />
        <input {...register("email")} placeholder="Email" />
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}
