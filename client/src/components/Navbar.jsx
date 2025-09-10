import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {

    const {user, setShowLogin, logout, credit, authType, setAuthType} = useContext(AppContext);

    const [state, setState] = useState(authType);

    const navigate = useNavigate();

    return (
        <div className='flex items-center justify-between py-4'>
            <Link to='/'>
                <img src={assets.logo} alt="" className='w-32 sm:w-40' />
            </Link>

            <div>
                {
                    user ?
                    <div className='flex items-center gap-2 sm:gap-3'>
                        <button onClick={()=> navigate('/buy')} className='cursor-pointer flex items-center gap-2 px-4 sm:px-6 py-1.5 border border-gray-400 sm:py-3 bg-gradient-to-r from-blue-200 to-pink-200 rounded-full hover:scale-105 transition-all duration-700'>
                            <img className='w-5' src={assets.credit_star} alt="" />
                            <p className='text-xs sm:text-sm font-medium text-gray-800'>Credits Left : {credit}</p>
                        </button>
                        <p className='text-gray-600 max-sm:hidden pl-4'>Hi! {user.name}</p>
                        <div className='relative group'>
                            <img src={assets.profile_icon} className='w-10 drop-shadow ' alt="" />
                            <div className='absolute hidden group-hover:block top-0 right-0 z-10 text-gray-700 rounded pt-12'>
                                <ul className='list-none m-0 p-2 bg-gray-100 rounded-md  text-sm'>
                                    <li onClick={logout} className='py-1 px-2 cursor-pointer pr-4'>Logout</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    :
                    <div className='flex items-center gap-2 sm:gap-5'>
                        <p onClick={()=> navigate('/buy')} className='cursor-pointer '>Pricing</p>
                        <button onClick={()=> {setShowLogin(true), setAuthType('Login')}} className='bg-zinc-800 text-white cursor-pointer px-7 py-2 sm:px-10 text-sm rounded-full'>Login</button>
                        <button onClick={()=> {setShowLogin(true), setAuthType('Sign Up')}} className='bg-gradient-to-r from-blue-600 to-red-500 hover:bg-gradient-to-r hover:from-blue-700 hover:to-red-600  transition-all duration-300 font-semibold hidden sm:block text-white cursor-pointer px-7 py-2 sm:px-10 text-base rounded-lg'>Sign Up</button>
                    </div>
                }
            </div>
        </div>
    )
}

export default Navbar
