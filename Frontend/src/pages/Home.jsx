import React from 'react'
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
         <div className='bg-top bg-center bg-[url(https://images.unsplash.com/photo-1578849054561-9270509838ef?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)] h-screen w-full pt-8  justify-between flex flex-col bg-red-300'>
               <img className='w-32 h-auto ml-5' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />
               <div className='bg-white pb-7 py-5 px-7'>
                  <h2 className='text-3xl font-bold'>Get Started with Uber</h2>
                  <Link to='/login' className='text-2xl flex items-center justify-center w-full bg-black  text-white py-3 rounded mt-5'>Continue</Link>
               </div>
         </div>
    </div>
  )
}

export default Home
