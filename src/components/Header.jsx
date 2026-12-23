import React from 'react'
import { FaRegCommentDots } from 'react-icons/fa'

function header() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[#f5f5f5] font-sans text-black">
      {/* Orange Top Bar */}
      <div className="h-[8px] w-full bg-[#771B61]"></div>

      {/* Main Header */}
      <div className="h-[64px] border-b border-[#cfcfcf] bg-[#f5f5f5] px-7 flex items-center">
        {/* Hamburger Menu */}
       

        {/* Logo */}
        <img
          src="/upmc.svg"
          alt="Boeing"
          className="w-[100px]"
        />
      </div>

      {/* Virtual Assistant */}
      <div className="bg-white px-[4vw] py-[15px]">
        <button
          type="button"
          className="flex h-[40px] w-full items-center justify-center gap-[10px] rounded-[60px] bg-[#771B61] text-[15px] font-bold text-white shadow-[0_0_22px_rgba(119,27,97,0.35)]]]"
        >
         <FaRegCommentDots className="text-[18px] text-white" />
          <span>Virtual Assistant</span>
        </button>
      </div>
    </header>
  )
}

export default header