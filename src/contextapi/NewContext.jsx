import Customer from "./Customer";
import {createContext} from "react";

export let ContextApi=createContext()

const NewContext=()=> {

  return (
    <ContextApi.Provider value='hello!!'>
        <Customer/>
    
    </ ContextApi.Provider>
  )
}

export default NewContext
