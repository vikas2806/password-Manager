import React from 'react'

const Navbar = () => {
  return (
    <div className="nav w-full">
      <nav className='bg-slate-800 flex justify-between px-4 py-2 h-14 text-white'>
        <div className="logo font-bold text-2xl"> <span className='bg-clip-text text-transparent bg-linear-to-r from-purple-500 to-blue-500 inline-block]'>Pass</span><span className='text-green-600'>&lt;Saver/&gt;</span></div>
        <ul>
          <li className='flex gap-8  text-white px-10  font-bold '>
            <a className='hover:underline ' href="#"> <lord-icon
              src="https://cdn.lordicon.com/rpvomrgr.json"
              trigger="hover"
              stroke="bold"
              colors="primary:#8930e8,secondary:#cb5eee"
              style={{ "width": "35px", "height": "35px" }}>
            </lord-icon></a>
            <a className='hover:underline text-center items-center' href="#"><lord-icon
              src="https://cdn.lordicon.com/vgxjrbxm.json"
              trigger="hover"
              stroke="bold"
              colors="primary:#8930e8,secondary:#cb5eee"
              style={{ "width": "35px", "height": "35px" }}>
            </lord-icon></a>
            <a className='hover:underline text-center items-center' href="#"><lord-icon
              src="https://cdn.lordicon.com/xwoqzdrz.json"
              trigger="hover"
              stroke="bold"
              colors="primary:#8930e8,secondary:#cb5eee"
              style={{ "width": "35px", "height": "35px" }}>
            </lord-icon></a>
            <a className='hover:underline text-center items-center' href="#"><lord-icon
              src="https://cdn.lordicon.com/rzsnbiaw.json"
              trigger="hover"
              stroke="bold"
              colors="primary:#8930e8,secondary:#cb5eee"
              style={{ "width": "35px", "height": "35px" }}>
            </lord-icon> </a>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
