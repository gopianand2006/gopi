import React from 'react'

export default function Home( {isLoggedIn} ) {
  return (
    <div>
      {isLoggedIn ? <p>Welcome back!</p> : <p>Please log in.</p>}
    </div>
  )
}
