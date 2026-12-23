import React from 'react'
import { FaRegCommentDots } from 'react-icons/fa'

function header() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[#f5f5f5] font-sans text-black">
      {/* Orange Top Bar */}
      <div className="h-[8px] w-full bg-[#4D148B]"></div>

      {/* Main Header */}
      <div className="h-[64px] border-b border-[#cfcfcf] bg-[#f5f5f5] px-7 flex items-center">
        {/* Hamburger Menu */}
       

        {/* Logo */}
        <img
          src="/fedex/fed_logo.svg"
          alt="Boeing"
          className="w-[120px]"
        />
      </div>

     
      {/* Virtual Assistant */}
      <div className="bg-white px-[4vw] py-[15px]">
        <button
          type="button"
          className="flex h-[40px] w-full items-center justify-center gap-[10px] rounded-[60px] bg-[#4C148B] text-[15px] font-bold text-white shadow-[0_0_22px_rgba(242,126,1,0.55)]"
        >
         <FaRegCommentDots className="text-[18px] text-white" />
          <span>Virtual Assistant</span>
        </button>
      </div>
     
    </header>
  )
}

export default header