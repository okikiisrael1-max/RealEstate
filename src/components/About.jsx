import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div id='About' className='flex flex-col w-full px-[10%] bg-gray-200 py-2.5'>
      <h1 className='flex font-bold text-3xl mx-auto text-center gap-1'>About  <span className='font-light underline decoration-1 underline-offset-1'>Our Company</span></h1>
      <div className='flex items-center justify-center  max-lg:flex-col gap-8 px-6 mt-6'>

        <div>
            <h1 className='font-bold text-2xl'>Who We Are</h1>
            <p className='mb-5'>At EasyBobo, we redefine real estate by blending innovation, integrity, and personalized service. Our mission is simple: to make property ownership accessible, transparent, and rewarding for everyone.</p>
            <h1 className='font-bold text-2xl'>Our Approach</h1>
            <p className='mb-5'>We don’t just list properties, we listen to your needs, understand your vision, and guide you every step of the way with professional insight and genuine care.</p>
            <h1 className='font-bold text-2xl'>Why Choose Us</h1>
            <p>With years of industry experience, a strong portfolio, and unmatched dedication, we provide strategic advice and dependable solutions whether you're a first-time buyer or seasoned investor.</p>
            <button className='rounded flex px-10 py-3 bg-blue-500 text-white cursor-pointer mt-2.5'>Read More!</button>
        </div>
        <img className='w-[350px]' src={assets.brand_img} alt="" />
      </div>
    </div>
  )
}

export default About
