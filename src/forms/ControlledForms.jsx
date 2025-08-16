import React, { useState } from 'react'
//! 1. Initialise the state
const ControlledForms = () => {

  let[email,setEmail]=useState("")
  let[password,setPasword]=useState("")

// 3.State Updation on onchange event

    let emailChange=(e)=>{
      setEmail(e.target.value)
    
    }

    let passChange=(e)=>{
      setPasword(e.target.value)
    }
  
  // ! submit button
  let handleSubmit=(e)=>{
    e.preventDefault()
    console.log({email: email,password: password});
    setEmail("")
    setPasword("")  }
    
  return (
    // 2. Pass the value attribute in I/P field
   <>
      <h2>Controlled Forms</h2>
      <form action="">
        <input type="email" placeholder="Enter Email" value={email} onChange={emailChange}/>
        <br />
        <input type="password" placeholder="Enter Password" ref={password} onChange={passChange}/>
        <br />

        
        <button onClick={handleSubmit}>Submit</button>
      </form>
    </>
  )
}

export default ControlledForms
