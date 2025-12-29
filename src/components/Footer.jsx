import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='bg-[#000f2e] py-6 text-white'>
    
    <div className='grid gap-1.5 md:flex md:justify-between px-[10%] mt-20 '>
      <div className='w-[40%]'>
        <img src={assets.logo_dark} alt="" />
        <p className='text-gray-400'>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      </div>
      <div>
        <h1 className='font-bold text-2xl'>Company</h1>
        <ul className='flex flex-col shrink-0 gap-2.5 text-gray-400'>
            <li><a href="#Home">Home</a></li>
            <li><a href="#About">About</a></li>
            <li><a href="#Contact">Contact Us</a></li>
            <li><a href="#">Privacy Policy</a></li>
        </ul>
      </div>
      <div className='md:w-[30%] w-full'>
        <h1 className='font-bold text-2xl'>Subscribe to Our NewsLetter</h1>
        <p className='text-gray-400'>The latest news, articles, and resources, sent to your inbox weekly.</p>
        <div className='flex w-full  bg-[#1e1e493b] h-12 rounded justify-between items-center mt-3'>
            <input type="Email" placeholder='Enter Your Email..' className='p-2.5 outline-0 border-0 text-white' />
            <button className='flex bg-blue-500 text-white rounded p-2'>Subscribe</button>
        </div>
      </div>
      
    </div>
    <hr className='text-gray-400 my-2 w-[80%] flex mx-auto' />
    <p className='text-gray-400 text-center' >Copyright 2025 © ZenithDev. All Right Reserved.</p>
    </div>
  )
}

export default Footer
