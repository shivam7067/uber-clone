import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'


const CaptainLogin = () => {


  const [email , setEmail ] = useState()
      const [password , setPassword ] = useState()
      const [captainData , setCaptainData] = useState({});
  
  
      const submitHandler = (e)=>{
        e.preventDefault();
       
        
          setCaptainData({
            email,password
          })
          // console.log(captainData);
          setEmail('');
          setPassword('');
      }
  return (


 <div className='p-7 flex h-screen flex-col  justify-between'>
      <div>

       <div className='-ml-7'> <img className='w-16 ml-3  mb-2' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />
         <img className=' flex w-16  mb-10' src="https://static.vecteezy.com/system/resources/previews/048/305/349/non_2x/driving-logo-driving-school-logo-free-vector.jpg" alt="" /></div>
        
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
         <p>new here ? <Link to='/captain-signup' className='text-blue-800'>Register as a Captain</Link></p>
      </div>

       <div>
           <Link to='/login'  className='bg-[#202750] flex items-center  justify-center text-white  font-semibold mb-5 rounded px-4 py-2 w-full'>Sign in as User</Link>
       </div>
    </div>


  )
}

export default CaptainLogin
