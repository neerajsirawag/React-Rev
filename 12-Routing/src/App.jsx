import React from 'react'
import {Route, Routes} from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import './index.css'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Product from './Pages/Product'
import Men from './Pages/Men'
import NotFound from './Pages/NotFound'
import Women from './Pages/Women'
import Kids from './Pages/kids'
import Courses from './Pages/Courses'
import CourseDetail from './Pages/CourseDetail'
import Navbar2 from './Components/Navbar2'

const App = () => {
  return (
    <div className='bg-black h-screen text-white'>
      
      <Navbar/>
      <Navbar2 />

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>

        <Route path='/courses' element={<Courses/>}/>
        <Route path='/courses/:id' element={<CourseDetail/>}/>

        <Route path='/product' element={<Product/>}>        
          <Route path='men' element={<Men/>}/>
          <Route path='women' element={<Women/>}/>
          <Route path='kids' element={<Kids/>}/>
        </Route>

        <Route path='*' element={<NotFound/>}/>
      </Routes>

      <Footer/>

    </div>
  )
}

export default App