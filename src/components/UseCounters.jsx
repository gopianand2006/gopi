import React from 'react'
import useCounter from '../custom/UseCounter'
export default function UseCounters() {
  const { count, increment, decrement } = useCounter();

  
  return (
    <div>
      <p>{count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  )
}
