import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar2 = () => {

    let navigate = useNavigate();

    return (
        <div className=' flex gap-3 p-3'>

            <button onClick={()=>{
                navigate(-1)
                }}
                className='bg-[#005865b7] text-black px-3 py-1 rounded-xl cursor-pointer font-bold'>
                &lt;
            </button>

            <button onClick={()=>{
                navigate(1)
                }}
                className='bg-[#005865b7] text-black px-3 py-1 rounded-xl cursor-pointer font-bold'>
                &gt;
            </button>

        </div>
    )
}

export default Navbar2