// import React from 'react
import {useState } from 'react'

const CounterApp=() =>{
 let [count,setCount]=useState(0)
 
 let inc=()=>{setCount(count+1)}
 let dec=()=>{
    if (count>0){
            setCount(count-1)
    }
}
    let reset=()=>{setCount(0)}
 
    return (
        <> 
        <center>
            <h3 >Counter App</h3>
        </center>        
        <h1>Count:{count}</h1>
         <button onClick={inc}>Increment</button>
         <button onClick={dec}>Decrement</button>
         <button onClick={reset}>Reset</button>
        
        </>
  )
}

export default CounterApp
