import Link from 'next/link'
import React from 'react'

const Nav = () => {
  return (
    <nav className='py-3'>
        <div className='container flex items-center justify-between gap-3'>
            <Link href="/" className='text-[17px] text-gray-800 font-[600] hover:text-primary'> Home</Link>
            <Link href="/" className='text-[17px] text-gray-800 font-semibold hover:text-primary'> Fresh Fruits</Link>
            <Link href="/" className='text-[17px] text-gray-800 font-semibold hover:text-primary'> Fresh Vegetables</Link>
            <Link href="/" className='text-[17px] text-gray-800 font-semibold hover:text-primary'> Himalayan Products</Link>
            <Link href="/" className='text-[17px] text-gray-800 font-semibold hover:text-primary'> Organic & Natural Foods</Link>
            <Link href="/" className='text-[17px] text-gray-800 font-semibold hover:text-primary'> Ayurvedic & Traditional Products</Link>
            <Link href="/" className='text-[17px] text-gray-800 font-semibold hover:text-primary'> Pulses & Lentils</Link>
            <Link href="/" className='text-[17px] text-gray-800 font-semibold hover:text-primary'> Herbs & Spices</Link>
        </div>
    </nav>
  )
}

export default Nav