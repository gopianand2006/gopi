import React from 'react'
import '../style/basic.css'
import  style from '../../src/cart.module.css'
import Button from '@mui/material/Button' 

import "bootstrap/dist/css/bootstrap.min.css"; 
function Styles() {
    const heading={
        color:"red",
        backgroundColor:"black",
    }
  return (
   <>
    <div style={heading}>hello</div>
    <div style={{color:"red"}}>para</div>
     <Button variant="contained">Hello World</Button>
    <Button variant="outlined">Hello World</Button>
    <button>submit</button>
    <div className={style.carts}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellendus placeat aperiam porro quidem exercitationem assumenda consequatur, eveniet distinctio voluptates omnis, modi, cum quae eos impedit error? Incidunt molestiae vitae doloribus!</div>
     <div className="show">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Architecto nam maiores possimus et vel, laborum doloribus eaque minus similique id earum ullam dolore tempora eveniet? Eligendi aperiam iure eaque eos?</div>
    <p className='btn btn-primary '>show</p>
   </>
  )
}

export default Styles