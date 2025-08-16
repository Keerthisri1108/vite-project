import  { useState } from 'react'

const Details = () => {

// ! Initialise the state
  let[data,setData]=useState({
    firstname:"",
    lastname:"",
    gender:""
  })

  let {firstname,lastname}=data;
 
  
  let handleChange=(e)=>{ 
     let {name,value}=e.target;

     setData({...data,[name]:value})
  }

   let handleSubmit=(e)=>{
    e.preventDefault()
    console.log(data);
    setData({
      firstname:"",
      lastname:"",
      gender:""
    })
   }   
  //  spread array
  //! let newarr=[...arr1,...arr2]
  
  return (
    <>
    <form>

    <h2>details</h2>
    <label>Firstname</label>
    
    <input type="text" name="firstname" id="" value={firstname}  onChange={handleChange}/> <br />
    <label htmlFor="lastname">lastname</label> 

    < input type="text"name='lastname' id='' value={lastname} onChange={handleChange}/> <br />
    <div name="gender" value="gender" onChange={handleChange}> 
      <label htmlFor="gender">Gender</label>
      <input type="radio" name="gender" id="male" value="male" />Male
       <input type="radio" name="gender" id="female" value="female" /> Female
    
    
    
    </div>





    <button onClick={handleSubmit}>Submit</button><br/>
    


      </form>
    </>
  )

}
export default Details
