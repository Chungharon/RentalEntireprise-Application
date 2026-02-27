'use client'
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'


const HeroSection = () => {
  return (
    <div className='relative h-screen'>
      <Image 
        src="/landing-splash.jpg"
        alt="Rentiful Rental platform Hero Section"
        fill
        className='object-cover object-center'
        priority
      />
      <div className='absolute inset-0 bg-black/60 '></div>
      <motion.div
      initial={{ opacity: 0, y:20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className='absolute top-1/3 transform -translate-x-1/2 -translate-y-1/2'
      >
      </motion.div>
    </div>
  )
}

export default HeroSection