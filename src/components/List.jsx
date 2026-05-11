import React from 'react'

export default function List() {
    const data=[
        {name:"dev",dept:"cse"},
        {name:"anu",dept:"it"}
    ]
    const product=[
        {id:1,name:"chair",price:"230"},
        {id:2,name:"monitor",price:"2300"},
        {id:3,name:"table",price:"2000"},
        
    ]
  return (
    <div>
        {
            data.map((e,i)=>(
                <li key={i}>{e.name}-{e.dept} </li>
            ))
        }
        <div style={{display:"flex",gap:"20px"}}>
        {product.map((p)=>(
            <div key={p.id}>
                <h1>{p.name}</h1>
                <p>{p.price}</p>
                <button>buy now</button>
            </div>
        ))}
        </div>
    </div>
  )
}
