import React from "react";
import { useRef } from "react";

const UncontrolledForms = () => {
  let emailRef = useRef();
  let passRef = useRef();
//Synthetic event
  let handleSubmit = (e) => {
    e.preventDefault();
    let a = emailRef.current.value;
    let b = passRef.current.value;
    // console.log(a,b);
    console.log({ email: a, password: b });
    
  };

  return (
    <>
      <h2>Uncontrolled Forms</h2>
      <form action="">
        <input type="email" placeholder="Enter Email" ref={emailRef} />
        <br />
        <input type="password" placeholder="Enter Password" ref={passRef} />
        <br />
        <button onClick={handleSubmit}> Submit</button>
      </form>
    </>
  )
}

export default UncontrolledForms;

