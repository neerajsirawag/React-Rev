import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='flex flex-nowrap shrink-0 overflow-x-auto gap-10 rounded-4xl p-3 h-full w-[70%] '>
        {props.users.map(function(elem,idx){
            return <RightCard key={idx} id={idx} users={elem}/>
        })}
    </div>
  )
}

export default RightContent
