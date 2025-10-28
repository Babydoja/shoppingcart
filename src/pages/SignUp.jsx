import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from 'react'
import sideimage from '../assets/SideImage.png'
import { Link, useNavigate } from 'react-router-dom'
import { auth } from "../config/auth";
import { toast } from "react-toastify";

export default function SignUp() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate =useNavigate()


  const registerUser = (e)=>{
    e.preventDefault()
    if (!name || !email || !password) {
      alert('please fill in the required details')
    }
    if (password.length < 6) {
      alert('password is too short')
    }else if (password.includes(123)) {
      alert('password is too weak')
    }
    if (!emailValidate(email)) {
      alert('Email is invalid')
    }

    const auth = getAuth();
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up 
        const user = userCredential.user;
        toast.success('User Register Successfully')
        navigate("/signin")
        // ...
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorCode);
        console.log(errorMessage);
        toast.error('Registration failed')
        
        // ..
      });


      setEmail('')
      setPassword('')
      setName('')

  }

  const emailValidate = (email)=>{
    const emailpattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return emailpattern.test(email)
  }


  return (
    <div className='flex justify-center gap-4 items-center my-4'>
      <div>
        <img src={sideimage} alt="" />
      </div>
      <div>
        <h1 className='text-4xl font-bold '>Create an account</h1>
        <p className='text-sm py-2'>Enter your details below</p>
        <div className='my-4'>
          <div>
            <input onChange={(e)=>setName(e.target.value)} value={name} type="text" placeholder='Enter your name'   className='border-b border-gray-200 p-2  w-[120%] my-3 '/>
          </div>
          <input onChange={(e)=>setEmail(e.target.value)} value={email} type="text" placeholder='Enter your email'  className='border-b border-gray-200 p-2  w-[120%] my-3 '/>
          <input onChange={(e)=>setPassword(e.target.value)} value={password} type="text" placeholder='Enter your password'  className='border-b border-gray-200 p-2  w-[120%] my-3 '/>
          <br />
          <button onClick={registerUser} className='bg-[#DB4444] text-white p-4 min-w-[120%] rounded-[5px] '>Create Account</button><br />
          <button className='border border-gray-200  p-4 min-w-[120%] rounded-[5px] my-2'>Sign up with Goggle</button>
          <div className='text-center text-[20px]'>
            <p>Already have an Account <Link to="/signin" className=' underline text-[#DB4444]'>Login</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}
