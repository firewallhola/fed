import React from 'react'
import { FaApple, FaGooglePlay } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="w-full bg-[#f7f7f7] border-t border-[#b5b5b5] px-4 py-7 text-[10px] md:text-[17px] text-[#2d2d2d] leading-[1.8] ">
      <div className="flex flex-col gap-2 text-center md:text-left">
        <div className="flex flex-col items-start text-left text-[#2d7be8] gap-4 text-sm pl-8 leading-[1.4] underline underline-offset-2">
     
          <span>Contact Us</span>
          <span>Feedback</span>
          <span>
            Protect Yourself From Website Fraud
          </span>
        </div>

        <div className="flex justify-center w-full mt-6 mb-0">
          <img
            src="/assets/alight_worklife_logo_black.svg"
            alt="Alight Worklife Logo"
            className="h-[30px] w-auto"
          />
        </div>

        <div className="flex justify-center items-center gap-4 mt-2 flex-wrap">
          <a href="#" className="block">
            <img
              src="/assets/alight-worklife-app-store.png"
              alt="Download on App Store"
              className="h-[42px] w-auto"
            />
          </a>

          <a href="#" className="block">
            <img
              src="/assets/alight-worklife-google-play.png"
              alt="Get it on Google Play"
              className="h-[42px] w-auto"
            />
          </a>
        </div>

      <div className="border-t border-[#d4d4d4] pt-4 mt-7">
        <div className="flex flex-wrap justify-start text-left gap-x-3 gap-y-1 text-sm leading-[1.5] text-[#2d7be8] pl-8 underline underline-offset-2">
          <span>Privacy Policy</span>
          <span>Terms Of Use</span>
          <span>Cookie Notice</span>
          <span>Cookie Settings [Do Not Sell or Share My Personal Information]</span>
        </div>
      </div>

        <p className="text-center text-[#6b6b6b] mt-2 text-sm mb-15">
          ©2026 Alight Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer