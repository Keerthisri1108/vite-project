import React from 'react'
//rafe

//rafce->shortcut to create a functional component with export

const Navbar = () => {
  return (
    <main className="navbar">
      <h1 className="Logo">My React Website</h1>
      <ul className="nav-links">
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </main>
  )
}

export default Navbar
