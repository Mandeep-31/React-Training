import React from 'react'

const Navbar = ({them,setThem}) => {
  return (
    <div>
      <h1>My App</h1>
      <nav>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

         <button onClick={()=>setThem(!them)}>Mode</button>
      </nav>
    </div>
  )
}

export default Navbar
