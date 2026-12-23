'use client';

import { useEffect, useState } from 'react';

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import LandingPage from '@/components/LandingPage';
import Image from '@/components/Image';


export default function BoeingPage() {
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPageLoading(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (pageLoading) {
    return (
      <main className="min-h-screen bg-white flex items-start justify-center pt-[100px]">

      <div className="flex flex-col items-center">

        <div className="relative w-[70px] h-[70px]">

          {/* Light gray ring */}

          <div className="absolute inset-0 rounded-full border-[8px] border-[#e5e5e5]"></div>

          {/* Dark rotating section */}

          <div className="absolute inset-0 rounded-full border-[8px] border-transparent border-l-[#555555] border-b-[#555555] animate-spin"></div>

        </div>

      </div>

    </main>
    );
  }

  return (
    <div>
    <Header/>
    <LandingPage/>
   <Image/>
      <Footer />
    </div>
  );
}