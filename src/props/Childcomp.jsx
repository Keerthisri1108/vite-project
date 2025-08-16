const Childcomp =(props) =>{
    console.log(props);
    //  const {student} = props;
    // const student = props.student;
    let {student,id,membership,certificate,task} = props;
    
  
    return (
        <>
        <h1>Child Component</h1>
        <h2>Student name:{student} </h2>
        <h2>ID: {id}</h2>
        <h2>Membership : {membership? "yes":"No"}</h2>
        <h2>certificate: {certificate===undefined? "check with cousellsors": "you got it" }</h2>
        <h2> Task: {task=== null ?"complete it":"Well done"}</h2>
        </>  
    );
}
export default Childcomp;
