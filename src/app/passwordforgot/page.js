"use client";
import React, { useState } from "react";
import { useRouter } from 'next/navigation'

const HERO_IMAGE = "/vestwell-new.webp";

export default function PasswordPage() {
   const router = useRouter()
  
    




  return (

    <div className="min-h-screen w-full bg-white font-sans pb-30 text-gray-900">

      <main className="mx-auto min-h-screen w-full max-w-[568px] bg-white">

        {/* IMAGE */}

        <div className="h-[130px] w-full overflow-hidden border-b-4 border-[#20c878] bg-[#1755d1]">

          <img

            src={HERO_IMAGE}

            alt=""

            className="block h-[120px] w-full object-cover"

          />

        </div>

        {/* FORM */}

        <section className="px-17 pb-[70px] pt-[70px] sm:px-[130px] sm:pb-[95px] sm:pt-[72px]">

          {/* TITLE */}

          <h1 className="mb-[52px] text-center text-[33px] font-normal leading-[1.05] tracking-[-1.5px] text-[#343741] sm:text-[30px]">

           Password reset

          </h1>
          <h2>
            Thanks for submitting your request.
If you have an account associated with: lanrelegend@gmail.com you can expect to see a password reset link in your inbox within 10 minutes.

If you do not see an email in that time, please check your spam folder or you may need to try a different email address. It can be a personal or work email address, so try both if you are having trouble.
          </h2>

          {/* SIGN UP */}
<p className="mt-9 text-center text-[14px] font-semibold text-[#525660]">
  <button
    type="button"
    onClick={() => router.push("/")}
    className="font-medium text-gray-900 underline"
  >
    return to login
  </button>
</p>

         

         

        </section>

      </main>

    </div>

  );

}