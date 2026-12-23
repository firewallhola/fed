'use client';

import { useEffect, useState } from 'react';

export default function Image() {
  const [currentImage, setCurrentImage] = useState(0);

  const images = [
    '/fedex/fed.jpg',
    '/fedex/fed.jpg',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 20 * 60 * 1000); // 20 minutes

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full flex justify-center">
      <img
        src={images[currentImage]}
        alt="Footer image"
        className="block w-full h-auto object-contain"
      />
    </div>
  );
}