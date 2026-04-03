import React from 'react'
import Navbar from '../../components/Header/Navbar'
import { Outlet } from 'react-router'
import Footer from '../../components/Footer/Footer'

export default function Root() {
  return (
    <div className='w-2/3 mx-auto'>
      <Navbar />
      <Outlet/>
      <Footer />    
    </div>
  )
}
