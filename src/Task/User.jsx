import React from 'react'
import userData from './user.json'
const User = () => {
    console.log(userData);
    
  return (
    <div  className='userContainer'>
        {      
            userData.map((value) => {

                console.log(value);
                return(
                    <div className='user' key={value.id}>
                        <h3 className='userName'>{value.login}</h3>
                        <img src={value.avatar_url} className='userImage'  />
                    </div>
                )
               
               
            })
        }
      
    </div>
  )
}

export default User
