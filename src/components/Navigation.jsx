import { useState } from 'react';
import React from 'react'
import { Link,Navigate } from 'react-router-dom'
export default function Navigation() {
    const [isLoggedIn, setIsLoggedIn] = useState(true); // Example authentication state

    const handleLogout = () => {
        setIsLoggedIn(false); // Update authentication state on logout
        <Navigate to="/crud" />; // Redirect to crud page after logout
    }
  return (
    <div>
        <nav>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/auth">Auth</Link></li>
                <li><Link to="/crud">CRUD</Link></li>
                <li><Link to="/redux">Redux Counter</Link></li>
                <li><Link to="/users">Users</Link></li>
            </ul>

        </nav>
        {isLoggedIn ? <p>Welcome back!</p> : <Navigate to="/auth" />} {/* Redirect to auth page if not logged in */}
       < input type="text" placeholder='name' />
       <button onClick={handleLogout}>Logout</button>
    </div>
  )
}
