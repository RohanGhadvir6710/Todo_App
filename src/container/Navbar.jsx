import React from 'react'

const Navbar = () => {
  return (
    
      <nav className="flex justify-around bg-indigo-800 text-white h-[5vh] items-center">
        <div className="logo">
           <span className="font-bold text-xl mx-9">iTask</span>
        </div>

        <ul className="flex gap-5 mx-15">
            <li className="cursor-pointer hover:font-bold transition-all duration-100">Home</li>
            <li className="cursor-pointer hover:font-bold transition-all duration-100">Your Tasks</li>
        </ul>
      </nav>
    
  )
}

export default Navbar
