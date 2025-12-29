import React from 'react'

const Contact = () => {
  return (
    <div id='Contact' className='flex w-full flex-col justify-center items-center px-[10%] py-3.5'>
      <h1 className='flex font-bold text-3xl mx-auto mt-3.5 text-center gap-1'>Contact <span className='font-light underline decoration-1 underline-offset-1'>With us</span></h1>
      <p className='text-gray-600 text-[18px] text-center mb-2.5'>Ready to Make a Move? Let’s Build Your <br /> Future Together</p>
      <div className='flex'>
        <form action="" className='flex flex-col w-full'>
            <div className='flex items-center gap-2.5 justify-between w-full'>
                <div>
                    <p>Your Name</p>
                    <input className='w-full h-11 rounded border p-2 border-gray-400 outline-0' type="text" placeholder='Full name here...' />
                </div>
                <div>
                    <p>Your Email</p>
                    <input className='w-full h-11 rounded border p-2 border-gray-400 outline-0' type="Email" placeholder='Full name here...' />
                </div>
            </div>
            <wbr></wbr>
            <p>Your Message</p>
            <textarea className='w-full h-32 rounded border p-2 border-gray-400 outline-0' name="message" placeholder='Message' id=""></textarea>
            <button className='w-40 h-11 mt-4 bg-blue-500 text-white rounded flex items-center justify-center mx-auto'>Send Message</button>
        </form>
      </div>
    </div>
  )
}

export default Contact
