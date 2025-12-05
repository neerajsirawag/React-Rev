import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
  return (
    <div className='py-5 justify-center flex gap-10'>
      <Link to={'/product/men'}> Men </Link>
      <Link to={'/product/women'}> Women </Link>
      <Link to={'/product/kids'}> Kids </Link>
      <Outlet />
    </div>
  )
}

export default Product