import React from 'react'
import { NavLink, useLocation } from 'react-router'

export default function Navbar() {
  const loc =useLocation();
  return (
    <nav className='bg-gray-900 text-white p-4 flex justify-center items-center gap-3 fixed w-full top-0 z-50'>
      <NavLink className={` p-2 text-lg rounded-3xl ${loc.pathname=="/"?"active":""} `} to={'/home'}>الرئيسية</NavLink>
      <NavLink className={'p-2 text-lg rounded-3xl  '} to={'/blog'}>المدونة</NavLink>
      <NavLink className={'p-2 text-lg rounded-3xl  '} to={'/about'}>من نحن</NavLink>
    </nav>
  )
}
