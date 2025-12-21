import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const UserLogin = () => {

    const [email , setEmail ] = useState()
    const [password , setPassword ] = useState()
    const [userData , setUserData] = useState({});


    const submitHandler = (e)=>{
      e.preventDefault();
        setUserData({
          email,password
        })
        console.log(userData)
        setEmail('');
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
          <h3 className='text-lg font-medium mb-2'>Enter Your Email</h3>
          <input onChange={(e)=>{
              setEmail(e.target.value);
          }} 
          value={email} type="email" placeholder='email@example.com' className='bg-[#eeeeee] mb-5 rounded px-4 py-2 w-full text-lg' />
          <h3 className='text-lg font-medium mb-2'>Enter Your Password</h3>
          <input
          onChange={(e)=>{
              setPassword(e.target.value);
          }}
           value={password} type="password" placeholder='Password' className='bg-[#eeeeee] mb-5 rounded px-4 py-2 w-full text-lg' />

          <button className='bg-[#111] text-white  font-semibold mb-3 rounded px-4 py-2 w-full'>Login</button>
       
        </form>
         <p>new here ? <Link to='/signup' className='text-blue-800'> create new account</Link></p>
      </div>

       <div>
           <Link to='/captain-login'  className='bg-[#313275] flex items-center  justify-center text-white  font-semibold mb-5 rounded px-4 py-2 w-full'>Sign in as Captain</Link>
       </div>
    </div>
  )
}

export default UserLogin
