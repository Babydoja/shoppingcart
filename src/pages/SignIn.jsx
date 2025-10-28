import React, { useState } from 'react'
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import sideimage from '../assets/SideImage.png'
import { Link, useNavigate } from 'react-router-dom'
import { auth } from "../config/auth";
import { toast } from 'react-toastify';

export default function SignIn() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()
  
  
    const loginUser = (e)=>{
      e.preventDefault()
      if (!email || !password) {
        alert('please fill in the required details')
      }


      const auth = getAuth();
      signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          // Signed in 
          const user = userCredential.user;
          // ...
          toast.success("user login in")
          navigate("/")
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          console.log(errorCode , errorMessage);
          toast.error("user not  login in")

          
        });
          
        setEmail('')
        setPassword('')
  
    }
  return (
     <div className='md:flex justify-center gap-4 items-center my-4'>
         <div>
           <img src={sideimage} alt="" />
         </div>
         <div>
           <h1 className='text-4xl font-bold '>Log in to Exclusive</h1>
           <p className='text-sm py-2'>Enter your details below</p>
           <div className='my-4'>
            
             <input onChange={(e)=>setEmail(e.target.value)} value={email} type="text" placeholder='Enter your email'  className='border-b border-gray-200 p-2  w-[120%] my-3 '/>
             <input onChange={(e)=>setPassword(e.target.value)} value={password} type="text" placeholder='Enter your password'  className='border-b border-gray-200 p-2  w-[120%] my-3 '/>
             <br />
             <button onClick={loginUser} className='bg-[#DB4444] text-white p-4 min-w-[120%] rounded-[5px] '>Create Account</button><br />
             <button className='border border-gray-200  p-4 min-w-[120%] rounded-[5px] my-2'>Sign up with Goggle</button>
             <div className='text-center text-[20px]'>
               <p>Dont have an Account <Link to="/signup" className=' underline text-[#DB4444]'>Sign up</Link></p>
             </div>
           </div>
         </div>
       </div>
  )
}
