import React ,{useState} from 'react'

export default function UseMemoHook() {
    const [search,setSearch]=useState('')

    const data=["apple","banana","grapes","orange","mango"]

    const filteredData=data.filter((item)=>{
        return item.toLowerCase().includes(search.toLowerCase())
    })
  return (
    <div>
        <input type="search" name="data" id="data" value={search} onChange={(e)=>setSearch(e.target.value)} />
       
        <ul>
            {filteredData.map((item,i)=>(
                <li key={i}>{item}</li>
            ))}
        </ul>
    </div>
  )
}
