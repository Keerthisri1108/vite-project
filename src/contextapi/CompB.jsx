import React from 'react'
import { useContext } from 'react'
import { ContextData } from './Context2'

const CompB = () => {
  
      let data=useContext(ContextData)
      console.log(data);
      let {empId,empName}=data
      
    return (
      <>
      <h3>Comp B --- Emp Id:{empId},Emp Name:{empName}</h3>
      </>
    )
  }
  
export default CompB
