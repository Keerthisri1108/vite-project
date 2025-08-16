import Childcomp from "./Childcomp";
import Comp2 from "./Comp2";
import Comp4 from "./Comp4";

const ParentComp = () => {

    // let items = ["dairymilk", "5star", "milkybar", "kitkat"];
    return (
        <>
        {/* <h1>Parent Component</h1>

         <Childcomp student="sam" id={123} membership={true} 
       certificate={undefined} task={null}/>
        
         <Comp2 items={items}></Comp2> */}

        <h1>Reciving the date from ParentComp to Comp4</h1>

        <Comp4 employeeName="John Doe" employeeId="E12345" role="Software Engineer" />
        <Comp4 employeeName="Jane Smith" employeeId="E67890" role="Project Manager" />
        <Comp4 employeeName="Alice Johnson" employeeId="E54321" role="System Analyst" />
           
        </>       
    )
    }

export default ParentComp;