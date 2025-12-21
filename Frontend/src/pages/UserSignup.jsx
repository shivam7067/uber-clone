import React from 'react'
import { Link } from 'react-router-dom';
import { useState } from 'react';
const UserSignup = () => {

       const [email , setEmail ] = useState()
       const [password , setPassword ] = useState()
        const [firstName , setFirstName ] = useState()
         const [lastName , setLastName ] = useState()
          const [userData , setUserData] = useState({});

  const submitHandler = (e)=>{
    e.preventDefault();
      setUserData({
        fullName : {
          firstName ,lastName
        },
        email,
        password
      })
      console.log(userData);
      
      setEmail('');
               setFirstName('');
               setLastName('');
               setPassword('');
  }
  return (
     <div className='p-7 flex h-screen flex-col  justify-between'>
      <div>
        <img className='w-16  mb-10' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />
        <form onSubmit={
          (e)=>{
            submitHandler(e);
             
          }
          } >

            <h3 className='text-base font-medium mb-2'>Enter Your Name</h3>
            <div className='flex gap-4 mb-5'>
                <input  value={firstName} onChange={(e)=>{
                  setFirstName(e.target.value);
                }}
                  type="text" placeholder='First Name' className='bg-[#eeeeee]   rounded px-4 w-1/2 py-2 text-base' />
                  <input  value={lastName} onChange={(e)=>{
                  setLastName(e.target.value);
                }}
                   type="text" placeholder='Last Name' className='bg-[#eeeeee]    rounded px-4  w-1/2 py-2 text-base' />
            </div>
          <h3 className='text-base font-medium mb-2'>Enter Your Email</h3>
          <input   value={email} onChange={(e)=>{
                  setEmail(e.target.value);
                }}
           type="email" placeholder='email@example.com' className='bg-[#eeeeee] mb-5 rounded px-4 py-2 w-full text-base' />
          <h3 className='text-base font-medium mb-2'>Enter Your Password</h3>
          <input  value={password} onChange={(e)=>{
                  setPassword(e.target.value);
                }}
          type="password" placeholder='Password' className='bg-[#eeeeee] font-medium mb-5 rounded px-4 py-2 w-full text-base' />

          <button className='bg-[#111] text-white  font-semibold mb-3 rounded px-4 py-2 w-full'>Create Account</button>
       
        </form>
         <p>Already have an account?? <Link to='/login' className='text-blue-800'>Login here</Link></p>
      </div>

       <div>
         <p className='text-[10px] leading-tight'>
          Your login details are securely protected and used only for authentication. We do not share your personal information with third parties.
         </p>
       </div>
    </div>
  )
}

export default UserSignup
