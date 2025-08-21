import React from 'react'
import heroimg from '../assets/heroimg.png'
import backgroundImage from '../assets/homeimg.webp'
import { motion } from 'framer-motion'
import { slideUpVariants, zoomInVariants } from './animation'

const Hero = () => {
  return (
    <div id='hero' className='bg-black w-full lg:h-[600px] h-fit m-auto pt-[60px] lg:pt-[50px] lg:px-[150px]
    px-[20] flex justify-between items-center lg:flex-row flex-col lg:gap-5 gap-[50px] bg-cover bg-center
    'style={{backgroundImage: `url(${backgroundImage})`}}>
      <motion.div
      initial="hidden"
      whileInView="visible"
      variants={slideUpVariants}
      className = 'lg:w-[60%] w-full flex flex-col justify-center items-start lg:gap-8 gap-4 '>
      <motion.h1
      variants={slideUpVariants}
      className='text-yellow-500 text-2xl '>
      WE ARE BUILDERS
      </motion.h1>
      <motion.h1
      variants={slideUpVariants}
      className='text-white uppercase text-[50px] font-bold'>
        We Will Build Your Dream
      </motion.h1>
      <div className='w-[120px] h-[6px] bg-yellow-400'></div>
      <p className='text-white text-[20px]'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolorem, veniam iusto harum tenetur tempora architecto voluptatem sequi? Deleniti, quae asperiores?</p>
      <motion.div
      initial= "hidden"
      whileInView="visible"
      variants={zoomInVariants}
      className='flex justify-center items-center gap-5'>
        <motion.button
        variants={zoomInVariants}
        className='bg-yellow-500 hover:bg-white hover:text-black px-10 py-3 rounded-lg text-black font-bold'>Read More
        </motion.button>
        <motion.button
        variants={zoomInVariants}
        className='border-white border-2 text-white hover:bg-yellow-400 hover:text-black rounded-lg px-10px py-3 font-bold '>Reach Us</motion.button>
      </motion.div>

      </motion.div>

      <div className='lg:w-[40%]  w-full flex justify-center lg:justify-end items-end'>
        <motion.img
        initial="hidden"
        variants={zoomInVariants}
        whileInView='visible'
        src={heroimg} alt='hero image' className='lg:h-[600px] h-[300px] lg:mb-[-100px]'/>
      </div>
    </div>
  )
}

export default Hero