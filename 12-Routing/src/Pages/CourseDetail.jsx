import React from 'react'
import { useParams } from 'react-router-dom'

const CourseDetail = () => {

    //perimeters used while calling this page
    const params = useParams()
    console.log(params);
    
  return (
    <div className='main'>
        {params.id} Course 
    </div>
  )
}

export default CourseDetail