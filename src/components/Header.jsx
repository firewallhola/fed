import React from 'react'
import { FaRegCommentDots } from 'react-icons/fa'

function header() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[#f5f5f5] font-sans text-black">
      {/* Orange Top Bar */}
      <div className="h-[8px] w-full bg-[#041E41]"></div>

      {/* Main Header */}
      <div className="h-[64px] border-b border-[#cfcfcf] bg-[#f5f5f5] px-7 flex items-center">
        {/* Hamburger Menu */}
       

        {/* Logo */}
        <img
          src="/otis/otis_logo.svg"
          alt="Boeing"
          className="w-[120px]"
        />
      </div>

      {/* Virtual Assistant */}
     
    </header>
  )
}

export default header