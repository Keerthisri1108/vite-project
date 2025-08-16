import React from 'react'
import { useState } from 'react'
import Child from './Child'
const Parent = () => {
    let [message,setMessage]=useState("good morning")
  return (
  <>
  <h3>Parent Message:{message}</h3>
  <Child Message={message}/>
  </>
  )
}

export default Parent
