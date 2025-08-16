import React from 'react'
import { useContext } from 'react'
import { ContextData } from './Context2'
const CompA = () => {


    let data=useContext(ContextData)
    console.log(data);
    let {empId,empName}=data
    
  return (
    <>
    <h3>Comp A --- Emp Id:{empId},Emp Name:{empName}</h3>
    </>
  )
}

export default CompA
