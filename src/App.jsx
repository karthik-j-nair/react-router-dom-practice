import React from 'react'
import Navbar from './components/Navbar'
import { Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import About from './pages/About';
import Blog from './pages/Blog';
import Blog1 from './pages/Blog1';
import Blog2 from './pages/Blog2';

const App = () => {
  return (
    <div className='h-screen w-full'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/blog' element={<Blog />}/>
        <Route path='/blog/blog1' element={<Blog1 />}/>
        <Route path='/blog/blog2' element={<Blog2 />}/>
      </Routes>
    </div>
  )
}

export default App
