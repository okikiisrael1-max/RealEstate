import React from 'react'
import {projectsData } from '../assets/assets'

const Projects = () => {
  return (
    <div id='Project' className='flex w-full flex-col justify-center items-center px-[10%] py-3.5'>
        <h1 className='flex font-bold text-3xl mx-auto mt-3.5 text-center gap-1'>Projects <span className='font-light underline decoration-1 underline-offset-1'>Completed</span></h1>
        <p className='text-gray-600 text-[18px] text-center mb-2.5'>Crafting Spaces, Building Legacies—Explore <br/> Our Portfolio</p>
      <div className='grid gap-5 overflow-x-auto w-full items-center md:flex'>
        {projectsData.map((project, index)=>(
            <div className='flex shrink-0 flex-col relative' key={index}>
                <img className='w-full md:w-52 mb-10 hover:scale-105 transition-all' src={project.image} alt={project.alt} />
                
                <div className='flex flex-col absolute shadow-md bottom-5 left-[5%] p-1.5 text-center bg-white text-gray-600 rounded w-[90%]'>
                    <h2 className=' font-black text-black'>{project.title}</h2>
                    <div className='flex text-sm text-center justify-between'>
                        {project.price} <span>|</span> {project.location}
                    </div>
                    
                </div>
            </div>
        ))}
      </div>
    </div>
  )
}

export default Projects
