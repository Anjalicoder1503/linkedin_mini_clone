import React from 'react'
import { Link } from 'react-router-dom'
const Navbar1 = () => {
  return (
    <nav className='w-[100%] bg-gray-100 md:px-[100px] px-[20px] flex justify-between py-4 box-border'>
        <Link to={'/'} className='flex justify-between'>
            <div className='flex gap-1 items-center cursor-pointer'>
                <h3 className='text-blue-800 font-bold text-3xl'>Linked</h3>
                <img src={'https://tse2.mm.bing.net/th/id/OIP.B7qfrT-NsO5g3m3xkkZAMwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3'} alt='LinkedInLogo' className='w-7 h-7'/>
               <h3 className='text-blue-800 font-bold text-3xl'></h3>
            </div>
        </Link>
        <div className='flex box-border md:gap-4 gap-2 justify-center items-center'>
            <Link to={'/signup'} className='md:px-4 md:py-2 box-border text-black rounded-3xl text-xl hover:bg-gray-200 cursor-pointer'>Join now</Link>
              <Link to={'/signin'} className='px-4 py-2 box-border border-1 text-blue-800 rounded-3xl text-xl hover:bg-blue-50 cursor-pointer'>Sign in</Link>
        </div>
    </nav>
  )
}

export default Navbar1