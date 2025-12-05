import React, { useState } from 'react'
import './index.css'

const App = () => {

  const [a, setA] = useState(0)

  return (
    <div>
      <h1 className='rounded-2xl my-3 mx-2 flex items-center justify-center font-bold text-9xl bg-gray-500 w-fit px-18 py-5'>{a} </h1>
      <button className='bg-green-500 rounded-xl' onClick={()=>{
        setA(a+1)
      }}>Increase</button>
      <button className='bg-red-500 rounded-xl' onClick={()=>{
        setA(a-1)
      }}>Decrease</button>
    </div>
  )
}

export default App 