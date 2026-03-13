import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../Components/Navbar/Navbar'
import Footer from '../Components/Footer/Footer'

export default function Layout() {
  return (
    <>
    <Navbar/>
    <div className='py-24 w-[80%] mx-auto'>

    <Outlet/>
    </div>
    
    <Footer/>
    </>
  )
}
