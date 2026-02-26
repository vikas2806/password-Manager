import React from 'react'

const Footer = () => {
  return (
    <div className='bg-slate-800 text-white flex-col justify-center items-center font-bold py-1 fixed bottom-0 w-full '>
         <div className=" text-center font-bold text-2xl "> <span className='bg-clip-text text-transparent bg-linear-to-r from-purple-500'>Pass</span><span className='text-green-600'>&lt;Saver/&gt;</span></div>
         <div className='text-center flex items-center gap-1 text-xl justify-center'>
           <span className='bg-clip-text text-transparent bg-linear-to-r from-purple-500 to-blue-500 inline-block]">'>
        Created By-Vikas</span>
         <lord-icon
    src="https://cdn.lordicon.com/yhyfzqqt.json"
    trigger="hover"
    stroke="bold"
    colors="primary:#2516c7,secondary:#9cf4df"
    style={{ "width": "35px", "height": "35px" }}>
</lord-icon>
    </div>
    </div>
  )
}

export default Footer
