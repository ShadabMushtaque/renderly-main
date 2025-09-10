import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { motion } from "motion/react"
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const Header = () => {

    const { user, setShowLogin } = useContext(AppContext);
    const navigate = useNavigate();

    const onClickHandler = () => {
        if (user) {
            navigate('/result')
        }
        else {
            setShowLogin(true);
        }
    }

    return (
        <motion.div className='flex flex-col justify-center items-center text-center my-20'
            initial={{ opacity: 0.2, y: 100 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >

            <motion.h1 className='text-4xl max-w-[300px] sm:text-7xl sm:max-w-[590px] mx-auto mt-10 text-center'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 2 }}
            >Transform Text Into Stunning <span className='text-blue-600'>Images</span>, Instantly.</motion.h1>
            <motion.p className='text-center max-w-xl mx-auto mt-8 text-md sm:text-lg text-[#545454]'
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
            >Bring your ideas to life with the power of AI. Just describe what you imagine—and watch it become a visual masterpiece in seconds.</motion.p>


            <div
                className='absolute left-5 2xl:left-28 -rotate-15 rounded-full hidden lg:block lg:w-56 xl:w-80 2xl:w-96'>
                <motion.img 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className='rounded-full p-1.5 border-gray-600 border' src={assets.ai_image_1} />
            </div>
            <div className='absolute top-40 right-5 2xl:right-36 rotate-15 hidden lg:block lg:w-60 xl:w-80 2xl:w-96'>
                <motion.img 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className='p-1.5 border border-gray-600 rounded-full' src={assets.ai_image_2} />
            </div>

            <motion.button onClick={onClickHandler} className='sm:text-lg text-white bg-black cursor-pointer w-auto mt-8 px-12 py-2.5 flex items-center gap-2 rounded-full'
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ default: { duration: 0.5 }, opacity: { delay: 0.8, duration: 1 } }}
            >
                Generate Images
                <img className='h-6' src={assets.star_group} alt="" />
            </motion.button>


            <motion.div className='flex flex-wrap justify-center mt-16 gap-3 '
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
            >
                {Array(6).fill('').map((item, index) => (
                    <motion.img
                        whileHover={{ scale: 1.05, duration: 0.1 }}
                        className='rounded hover:scale-105 transition-all duration-300 cursor-pointer max-sm:w-10'
                        src={index % 2 === 0 ? assets.sample_img_1 : assets.sample_img_2}
                        alt='' key={index} width={70} />
                ))}
            </motion.div>
            <motion.p className='mt-2 text-neutral-600'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
            >Generated images from Renderly.ai</motion.p>
        </motion.div>
    )
}

export default Header
