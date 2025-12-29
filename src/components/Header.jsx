import React from 'react'
import '../index.css'
import Navbar from './Navbar'

const Header = () => {
  return (
    <div id='Header' className='w-full flex flex-col justify-center h-screen bg-cover items-center text-white px-8 md:px-[10%]' style={{backgroundImage: 'url("header_img.png")'}}>
      <Navbar/>
        <h1 className='text-4xl md:text-6xl font-black text-center'>
          Find a Place That Feels Like Home
        </h1>
        <h3 className='text-[18px] md:text-2xl text-center'>Discover premium properties tailored to your lifestyle where comfort meets convenience and every detail matters.</h3>
        <div className='flex mx-auto py-2.5 gap-5'>
          <button className='rounded flex px-10 py-3 bg-white text-black cursor-pointer'>Explore!</button>
          <button className='rounded flex px-10 py-3 bg-blue-600 text-white cursor-pointer'>Contact</button>
        </div>
    </div>
  )
}

export default Header
