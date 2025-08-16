// Task :  Make Comp4.jsx as a child of CompParent.jsx . Send props to Comp4.jsx ( send employeeName , employeeId and role as a prop along with their values) display it through Comp.4jsx  

const Comp4 =(props) =>{
    const { employeeName, employeeId, role } = props;
    console.log(props);

    return(
        <>
            <h2>Employee Name: {employeeName}</h2>
            <h2>Employee ID: {employeeId}</h2>
            <h2>Role: {role}</h2>
        </>
    )



}
export default Comp4;