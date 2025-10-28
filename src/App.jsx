import { useState } from 'react'
import './App.css'
import TopNavbar from './component/TopNavbar'
import Navbar from './component/Navbar'
import HomePage from './pages/HomePage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SinglePage from './pages/SinglePage'
import CartPage from './pages/CartPage'
import SignUp from './pages/SignUp'
import CheckoutPage from './pages/CheckoutPage'
import EcommerceApp from './pages/About'
import SignIn from './pages/SignIn'
import { ToastContainer } from 'react-toastify'
import Shop from './pages/Shop'
import About from './pages/About'


function App() {


  return (
    <>
      <BrowserRouter>
      <ToastContainer/>
        <TopNavbar/>
        <Navbar/>
        <Routes>
          <Route element={<HomePage/>} path='/'/>
          <Route element={<SinglePage/>} path='/single/:id'/>
          <Route element={<CartPage/>} path='/cart'/>
          <Route element={<SignUp/>} path='/signup'/>
          <Route element={<SignIn/>} path='/signin'/>
          <Route element={<CheckoutPage/>} path='/checkout'/>
          <Route element={<Shop/>} path='/shop'/>
          <Route element={<About/>} path='/about'/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
