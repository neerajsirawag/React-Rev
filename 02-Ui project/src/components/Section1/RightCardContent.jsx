import React from 'react'

const RightCardContent = (props) => {
  return (
        <div className='absolute top-0 left-0 h-full w-full bg-gray-900/40 p-8 flex flex-col justify-between text-white'>
            <h2 className='bg-white text-2xl font-bold text-black h-12 w-12 rounded-full flex justify-center items-center'>{props.id + 1}</h2>
            <div className=''>
                <p className='text-xl leading-normal mb-10 max-w-40'>
                    {props.users.intro}
                </p>
                <div className='flex justify-between'>
                    <button style={{backgroundColor:props.users.color}} className='text-lg font-medium rounded-full px-8 py-2'>{props.users.tag}</button>
                    <button style={{backgroundColor:props.users.color}} className='text-lg font-medium rounded-full px-4 py-2'><i className="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>
  )
}

export default RightCardContent