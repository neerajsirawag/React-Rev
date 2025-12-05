import React, { useState } from 'react'

const App = () => {
  const [num, setnum] = useState({user:'Neeraj',age:22})
  
  const btnclicked =() =>{
    setnum(prev=>({
      ...prev,
      age: 23
    }))
  }

  return (
    <div>
      <h1>{num.user},{num.age}</h1>
      <button onClick={btnclicked}>Click</button>
    </div>
  )
}

export default App