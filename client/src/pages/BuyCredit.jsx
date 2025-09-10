import React, { useContext } from 'react'
import { assets, plans } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import { motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'

const BuyCredit = () => {
  const { user, backendUrl, loadCreditData, token, setShowLogin } = useContext(AppContext);

  const navigate = useNavigate();

  const initPay = async (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Credits Payment',
      description: 'Credits Payment',
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => {
        try {
          const {data} = await axios.post(backendUrl + '/api/user/verify-payment', response, {headers: {token}})
          if (data.success) {
            loadCreditData();
            navigate('/')

            toast.success('Credit Added')
          }

        } catch (error) {
          toast.error(error.message)
        }
      }
    }

    const rzp = new window.Razorpay(options)
    rzp.open();
  }

  const paymentRazorpay = async (planId) => {
    try {
      if (!user) {
        setShowLogin(true);
        return;
      }

      const {data} = await axios.post(backendUrl + '/api/user/pay-credit', { planId }, { headers: { token }})

      if (data.success) {
        initPay(data.order)
      }

    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className='min-h-[80vh] text-center pt-14 mb-10'>
      <button className='border border-gray-400 bg-black text-white px-10 py-2 rounded-full mb-6 uppercase'>Our Plans</button>

      <h1 className='text-center text-3xl font-medium mb-10 sm:mb-12'>Choose the plan</h1>


      <div className='flex flex-wrap justify-center gap-6 text-left'>
        {plans.map((item, index) => (
          <div key={index} className='bg-transparent text-black border border-slate-700 drop-shadow-sm w-64  rounded-lg py-12 px-8 hover:scale-105 transition-all duration-500'>
            {index == 0 && <p className='absolute -top-6 px-6 py-2 left-6 bg-amber-300 rounded-full'>Popular Plan</p>}
            <img width={30} src={assets.logo_icon} alt="" />
            <p className='mt-3 mb-1 text-xl font-medium'>{item.id}</p>
            <p className='text-sm'>{item.desc}</p>
            <p className='mt-6'>
              <span className='text-3xl font-medium'>₹ {item.price} </span>/ {item.credits} credits</p>
            <button onClick={() => paymentRazorpay(item.id)} className='w-full cursor-pointer bg-gray-800 hover:bg-gray-900 text-white mt-8 text-sm rounded-md py-2.5 min-w-52'>{user ? 'Purchase' : 'Get Started'}</button>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default BuyCredit
