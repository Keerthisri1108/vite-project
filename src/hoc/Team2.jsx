import React from 'react'
import Hoc from './hoc'

const Team2 = (props) => {
  
    let {price,incPrice}=props
    return (
    <>
    <h3>Team 2</h3>
    <h2>Price: Rs {price} Lakhs</h2>
    <button onClick={incPrice}>Increase Price</button>
    </>
  )
}

export default Hoc(Team2)
