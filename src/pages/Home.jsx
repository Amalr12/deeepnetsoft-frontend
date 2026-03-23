import React from 'react'
import Header from '../Components/Header'
import { Link } from 'react-router-dom'
import Footer from '../Components/Footer'

function Home() {
  return (
    <>
    <Header/>
    <div className="hero-section bg-black h-screen flex flex-col items-center justify-center space-y-8">
        <h1 className='text-6xl text-center text-white'>Welcome to DeepNetSoft</h1>
      <Link to={"/menu"}>  <button className='bg-gray-600 text-wite font-bold text-2xl py-4 px-6 rounded'>MENU</button></Link>
    </div>
    <Footer/>
    </>
  )
}

export default Home