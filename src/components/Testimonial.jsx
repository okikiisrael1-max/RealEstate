import React from 'react'
import {testimonialsData, assets}  from '../assets/assets'

const Testimonial = () => {
  return (
    <div id='Testimonial'>
       <h1 className='font-bold text-3xl mx-auto mt-3.5 text-center gap-1'> Customer <span className='font-light underline decoration-1 underline-offset-1'>Testimonial</span></h1>
        <p className='text-gray-600 text-[18px] text-center mb-2.5'>Real Stories from Those Who Found Home <br/> with Us</p>
    <div className='container grid md:flex items-center justify-center gap-5 px-[10%] w-full mx-auto'>
        {testimonialsData.map((Testimonial, index)=> (
            <div className='px-3.5 py-5 rounded shadow-2xs border-2 border-gray-400 shadow-gray-600 bg-white flex flex-col items-center justify-center w-[400px]' key={index}>
                <img src={Testimonial.image} alt="" />
                <h1 className='font-bold text-2xl'>{Testimonial.name}</h1>
                <h3 className='text-2xs text-gray-500'>{Testimonial.title}</h3>
                <span className='my-2.5 flex mx-auto gap-1'><img src={assets.star_icon}  alt="" /><img src={assets.star_icon}  alt="" /><img src={assets.star_icon}  alt="" /><img src={assets.star_icon}  alt="" /><img src={assets.star_icon} alt="" /></span>
                <p className='text-center text-gray-600 text-sm'>{Testimonial.text}</p>
            </div>
        ))}
    </div>
    </div>
  )
}

export default Testimonial
