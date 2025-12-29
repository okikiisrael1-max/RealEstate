import React, { useState } from 'react'
import "../index.css"
import { assets } from '../assets/assets'

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const navbar = document.getElementById('navbar')

  return (
        <div id='navbar' className='flex z-1 absolute top-0 left-0 w-full justify-between items-center px-5 py-2 md:px-10'>
          <img src={assets.logo} alt="" />
            <ul className='hidden md:gap-5 text-white md:flex'>
              <li>
                <a href="#Home">Home</a>
              </li>
              <li>
                <a href="#About">About</a>
              </li>
              <li>
                <a href="#Project">Projects</a>
              </li>
              <li>
                <a href="#Testimonial">Testimonial</a>
              </li>
              <li>
                <a href="#Contact">contact</a>
              </li>
            </ul>

          <button className='hidden bg-white text-black rounded-full px-5 py-2.5 md:flex'>Login</button>
          <span onClick={()=>{setShowMobileMenu(true)}} className='flex md:hidden'><img src={assets.menu_icon} alt="" /></span>

          {/* -----------------Mobile Navlinks ---------------- */}
          <div className={`fixed p-2.5 top-0 left-0 ${showMobileMenu ? ' w-dvw h-dvh' : 'w-0 h-0 ml-[-100vw]'} transition-all bg-white text-gray-600  justify-center p-5`}>
            <img onClick={()=>{setShowMobileMenu(false)}} className='absolute right-2.5 w-6 mr-2.5' src={assets.cross_icon} alt="" />
              <ul className='flex flex-col gap-3 text-center'>
                <li><a onClick={()=>{setShowMobileMenu(false)}} href="#Home">Home</a></li>
                <li><a onClick={()=>{setShowMobileMenu(false)}} href="#About">About</a></li>
                <li><a onClick={()=>{setShowMobileMenu(false)}} href="#Project">Projects</a></li>
                <li><a onClick={()=>{setShowMobileMenu(false)}} href="#Testimonial">Testimonial</a></li>
                <li><a onClick={()=>{setShowMobileMenu(false)}} href="#Contact">Contact</a></li>
              </ul>
          </div>
        </div>
  )
}


export default Navbar
