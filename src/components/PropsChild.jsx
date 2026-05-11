import React from 'react'

export default function PropsChild({ name , age, cards, onClick }) {
  return (
    <div>
      <p>Hello, {name}! You are {age} years old.</p>
      <p>Product: {cards.name}</p>
      <p>Price: ${cards.price}</p>
      <button onClick={onClick}>Click Me</button>
    </div>
  )
}
