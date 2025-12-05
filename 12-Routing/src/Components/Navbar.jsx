import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='bg-[#001a1e]'>

      <nav className='flex flex-row items-center justify-between px-10 py-5'>
        
        <h2 className='text-4xl font-semibold'>Neeraj's</h2>
        
        <div className='flex gap-10 text-xl'>
          <Link to={'/'}>Home</Link>
          <Link to={'/about'}>About</Link>
          <Link to={'/contact'}>Contact</Link>
          <Link to={'/product'}>Product</Link>
          <Link to={'/courses'}>Courses</Link>
        </div> 

      </nav>

    </div>
  )
}

export default Navbar