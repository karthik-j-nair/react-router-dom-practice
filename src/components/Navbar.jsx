import React from 'react'
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className='navbar w-full px-20 py-4 flex justify-between bg-zinc-300'>
      <h1 className='text-2xl font-bold'>React Router DOM</h1>
      <input className='text-xl px-2 py-1 rounded-4xl border-2 border-zinc-500' placeholder='Search...' type="text" />
      <div className='elems flex gap-8 text-lg'>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/blog'>Blog</Link>
      </div>
    </div>
  )
}

export default Navbar
