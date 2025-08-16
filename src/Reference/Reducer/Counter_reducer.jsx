import { useReducer } from "react";



import React from 'react'
let intialState={
    count:0
}

let reducer=(state,action)=>{
    // state => {count:0}
    // action => {type: incre}
    switch (action.type) {
        case "increament":
            // return {count:state.count+1} 
            return {count:state.count+action.value}
        case "decrement":
        //    return {count:state.count-1} 
        return {count:state.count-action.value}


        case "reset" :
        return {count:0}
           
    
        default:
            break;
    }
}
const Counter = () => {
    let [state,dispatch]=useReducer(reducer,intialState)

  return (
    <div>
    <h2>Counter with UseReducer</h2>  
    <h2>Count:{state.count}</h2>
    
    <button onClick={()=> dispatch({type:"increament" ,value:1 })}>Inc by 1</button>
    <button onClick={()=> dispatch({type:"increament" ,value:10 })}>Inc by 10</button>
    <button onClick={()=> dispatch({type:"decrement", value:1 })}>Dec  by 1</button>
    <button onClick={()=> dispatch({type:"decrement" ,value: 10})}>Dec by 10</button>
    <button onClick={()=> dispatch({type:"reset"})}>Reset</button>
    
    
    </div>
  )
}

export default Counter
