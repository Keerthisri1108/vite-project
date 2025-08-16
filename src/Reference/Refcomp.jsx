import React from 'react'
import { useRef } from 'react'
const Refcomp = () => {
    let h1Ref=useRef()
    console.log(h1Ref);
    let paraRef=useRef();

    let changeCss= ()=>{ 
        h1Ref.current.style.color="blue",
        h1Ref.current.style.fontSize="50px",
        paraRef.current.style.color="red",
        paraRef.current.style.fontSize="30px"
    }

    return (
   <>
    <h1 ref={h1Ref}>Reference id inbuilt object</h1>
    <p ref={paraRef}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quaerat iste quos placeat perspiciatis maxime adipisci aut veritatis ullam repellat neque nisi magnam aliquid quidem tenetur molestiae iure ut, voluptates dolores.</p>

   <button onClick={changeCss}>changeCss</button>
   </>
  )
}

export default Refcomp
