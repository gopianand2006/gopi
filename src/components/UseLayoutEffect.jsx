import React,{useLayoutEffect,useRef} from 'react'

export default function UseLayoutEffect() {
    const divRef = useRef(null);

    useLayoutEffect(()=>{
        console.log(divRef.current.getBoundingClientRect());
        divRef.current.style.backgroundColor = "lightblue";
        divRef.current.getBoundingClientRect().width = 200;
    })
  return (
    <div ref={divRef}>UseLayoutEffect</div>
  )
}
