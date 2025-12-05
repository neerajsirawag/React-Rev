import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className='h-130 flex flex-col items-center justify-center text-red-900'>
        <h1 className='text-9xl'>
            404
        </h1>
        <h3 className='text-3xl'>
            Page Not Found
        </h3>
        <button className='text-2xl bg-green-500 text-black px-3 py-1 mt-10 rounded-xl'> <Link to={'/'}>Back to Home</Link></button>
    </div>
  )
}

export default NotFound