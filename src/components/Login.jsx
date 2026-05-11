import React from 'react'
import Home from './Home';
export default function Login() {
    const isLoggedIn=true;
  return (
    <div>
<Home isLoggedIn={isLoggedIn}/>
    </div>
  )
}
   