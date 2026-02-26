import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Manger from './components/Manger'
import Footer from './components/Footer'

function App() {

  return (
    <> 
     {/* absolute inset-0 -z-10   <div className='min-h-[87vh]'>*/}
       
    <Navbar/>
     <div className=" md:w-full absolute min-h-screen w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]">
   <Manger/>  
   </div>
   <Footer/>
   
<div>
 
   </div>


    </>
  )
}

export default App
