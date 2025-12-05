import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {

  const users= [
    {
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: 'Prime customers, that have access to bank credit and are satisfied with the current product',
      tag: 'Satisfied',
      color:'royalblue'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1669125725706-fda451eadb77?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: 'Prime customers, that have access to bank credit and are not satisfied with the current service',
      tag: 'Undeserved',
      color:'green'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1665990293936-aa342569000e?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: 'Customers from near-prime and sub-prime segments with no access to bank credits',
      tag: 'Underbanked',
      color:'lightseagreen'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1741831303595-88d39a43a2f7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: 'Customers from near-prime and sub-prime segments with no access to bank credits and broke',
      tag: 'Overwhelmed',
      color:'pink'
    }
  ]

  return (
    <div >
      <Section1 users={users}/>
      <Section2/>
    </div>
  )
}

export default App