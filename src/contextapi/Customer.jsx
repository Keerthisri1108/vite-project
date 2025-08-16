import React from 'react'
import { useContext } from 'react'
import {ContextApi } from './NewContext'

//rafc
const Customer = () => {
    let data = useContext(ContextApi)
    console.log(data);
    
  
    return (
   <>
   <h2>Customer</h2>
   <h3>{data}</h3>
   </>
  )  
}

export default Customer
