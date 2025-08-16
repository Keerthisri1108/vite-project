import React from "react";
import { useRef, useState } from "react";

const Theme_task = () => {
  let containerRef = useRef();
  let h1Ref = useRef();
  const [isDark, setIsDark] = useState(false);

  let changeCss = () => {
    setIsDark(!isDark);
    if (!isDark) {
      containerRef.current.style.backgroundColor = "black";
      containerRef.current.style.minHeight = "100vh";
      h1Ref.current.style.color = "white";
      h1Ref.current.innerText = "This is Dark Mode";
    } else {
      containerRef.current.style.backgroundColor = "white";
      containerRef.current.style.minHeight = "100vh";
      h1Ref.current.style.color = "black";
      h1Ref.current.innerText = "This is Light Mode";
    }
  };
  return (
    <div ref={containerRef} >
      <h1 ref={h1Ref} style={{color:"black"}}>This is Light Mode</h1>
      <button onClick={changeCss}>Theme Button</button>
    </div>
  );
};
export default Theme_task;