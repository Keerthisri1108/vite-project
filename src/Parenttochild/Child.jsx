import React from 'react'
import { useState } from 'react'

const Child = (props) => {
  
  let {Message}=props
  
    return (
   <>
   <h2>Child Message:{Message}</h2>
   </>
  )
}

export default Child
