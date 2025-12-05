import React from 'react'
const App = () => {

  // const user = {
  //   username: 'Neeraj',
  //   age: 23,
  //   city: 'Bhiwani'
  // }

  // localStorage.setItem('user',JSON.stringify(user))

  console.log(JSON.parse(localStorage.getItem('user')))


  return (
    <div>

    </div>
  )
}

export default App