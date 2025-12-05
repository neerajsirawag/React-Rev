import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const App = () => {

  const [num, setNum] = useState(0)

  useEffect(function(){
    console.log("Use effect is running...");
  },[])

  return (
    <div>
      <h1>{num}</h1>
      <button
        onClick={()=>{
          setNum(prev=>prev+1)
        }}>
        click me
      </button>
    </div>
  )
}

export default App