import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { IoMenu } from "react-icons/io5";


function Header() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("");
    return (
        <>
            <nav className="bg-black text-white p-4 relative z-50">

            <div className="flex items-center justify-around">

                
                    <div className="text-2xl font-bold">
                        <Link href="/" className="flex items-center">
                       <h1> <span className="bebas-neue-regular text-orange-400">DEEP</span>NET<span className='text-gray-700'>SOFT</span ></h1>
                       </Link>
                        
                    </div>
                    <div className='text-center ps-40 hidden md:flex'>
                          <img className='w-20' src="/Frame 532.png" alt="" />
                        </div>
              

                <ul className="hidden md:flex space-x-6 text-lg font-bold z-10 p-5">
                   <li><Link to="/">HOME</Link></li>
                    <li><Link to="/aboutt">MENU</Link></li>
                    <li><Link to="/products">MAKE A RESERVATION</Link></li>
                    <li><Link to="/contact">CONTACT</Link></li>
                </ul>

                <IoMenu
                    onClick={() => setOpen(!open)}
                    className="h-10 w-10 md:hidden cursor-pointer not-odd: z-10"
                />

            </div>

            {open && (
                <ul className="flex flex-col mt-4 space-y-4 md:hidden text-lg font-bold z-10 ">
                    <li><Link to="/">HOME</Link></li>
                    <li><Link to="/aboutt">MENU</Link></li>
                    <li><Link to="/products">MAKE A RESERVATION</Link></li>
                    <li><Link to="/contact">CONTACT</Link></li>
                </ul>
            )}

        </nav>

        </>
    )
}

export default Header