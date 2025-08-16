import React from 'react'
import { createContext } from 'react'

export  let ContextData=createContext()
const Context2 = (props) => {


    let empId=1
    let empName="Sam"
  return (
   
    <ContextData.Provider value={{empId,empName}}>

        {props.children}
    </ContextData.Provider>
  )
}

export default Context2
