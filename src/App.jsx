import React from "react";
import Classcomp from "./Classcomp";
import Fragcomp from "./Frangcomp";
import ParentComp from "./props/Parentcomp";
import Defaultcomp from "./props/Defaultcomp";
import Greeting from "./props/Greeting";
import Mapcomp from "./props/Mapcomp";
import Assig_map from "./Assig_map";
import ComponentA from "./props-drilling/ComponentA";
import Condtional_rendering from "./condtional-rendering/Condtional_rendering";
import Inline from "./css-react/Inline";
import Indore from "./css-react/Indore";
import "./global.css";
import Kerela from "./css-react/kerala";
import Navbar from "./Task/Navbar";
import User from "./Task/User";
import Product from "./Task/Product";
import CounterApp from "./states/CounterApp";
import FirstState from "./states/FirstState";
import NewContext from "./contextapi/NewContext";
import CompA from "./contextapi/CompA";
import CompB from "./contextapi/CompB";
import Context2 from "./contextapi/Context2";
import Team1 from "./hoc/Team1";
import Team2 from "./hoc/Team2";
import Parent from "./Parenttochild/Parent";
import Child from "./Parenttochild/Child";
import UncontrolledForms from "./forms/UncontrolledForms";
import ControlledForms from "./forms/ControlledForms";
import Details from "./forms/Details";
import Refcomp from "./Reference/Refcomp";
import Theme_task from "./Reference/Theme_task";
import Counter from "./Reference/Reducer/Counter_reducer";

import { useSelector, useDispatch } from "react-redux";
import { decrement, increment, reset } from "./Redux/counterSlice";














const App = () => {
  // let date='15th july'
  // //let date = new Date().toLocaleDateString();
  
  // !useSelector()
  // ! useDispatch()
  let count=useSelector((state)=>state.counter.value)
  let dispatch=useDispatch()
  
  
  
  
  
  return (
    <main className="">
      {/* //     <h2>App- function based component</h2>
          //     <label htmlFor=""></label>
          //     <h2>today's date is {date}</h2>
          //     <Fragcomp />
          //     <Classcomp /> */}
      {/* <ParentComp /> */}
      {/* 
              <Defaultcomp movie="Naban" Actor="Vijay" Rating={5}/>
              <Defaultcomp movie="Vikram" Actor="" Rating={4.5}/>
              <Defaultcomp movie= "" Actor="Surya" Rating={4}/>
              */}
      {/* <Mapcomp batch={["React", "Angular", "Vue", "Node"]} /> */}
      {/* <Assig_map car={["BMW", "Audi", "Mercedes", "Ford", "Volvo"]} />
      <Assig_map car={["Tata", "Hyundai", "Kia", "Toyota"]} /> */}
      {/* <Greeting name='MSD'>Happy Birthday</Greeting>
              <Greeting name='Rohit'>Wish you a great year ahead</Greeting>
              */}
      {/* <ComponentA />  */}
      {/* <Condtional_rendering /> */}
      {/* <Inline />
      <Indore /> 
      <Kerela />*/}
      {/* <Navbar />
      <User />
      <Product /> */}
      {/* <FirstState /> */}
      {/* <CounterApp/> */}
      {/* <NewContext/>
      <Context2>
        <CompA/>
        <CompB/>
      </Context2>
      <Team1/>
      <Team2/> */}

      {/* <Parent/> */}
   

      {/* <Refcomp/> */}
      {/* <UncontrolledForms/> */}
       {/* <ControlledForms/>  */}
      {/* <Details /> */}

        {/* <Theme_task/> */}

        {/* <Counter/> */}




        {/* !Redux */}

        <h2>Counter using Redex</h2>
        <h2>Count:{count}</h2>
        <button onClick={()=>dispatch(increment())}>Increment</button>
        <button onClick={()=>dispatch(decrement())}>Decrement</button>
        <button onClick={()=>dispatch(reset())}>Reset</button>


    </main>
  );
};
export default App;
