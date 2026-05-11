import React from 'react'
import PropsChild from './PropsChild';
export default function PropsParent() {
    const product={
        name:"Laptop",
        price:170000

    }
    function handleClick(){
        alert("Button Clicked")
    }
  return (
    <div>
        <PropsChild name="John Doe" age={25} cards={product}  onClick={handleClick}/>
    </div>
  )
}
