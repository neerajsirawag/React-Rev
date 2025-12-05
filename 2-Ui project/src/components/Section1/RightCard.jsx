import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-full w-70 shrink-0 rounded-4xl relative overflow-hidden'>
        <img className='h-full w-full object-cover ' src={props.users.img} alt="" />
        <RightCardContent id={props.id} users={props.users}/>
    </div>
  )
}

export default RightCard