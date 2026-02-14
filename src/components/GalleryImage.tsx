'use client';

import Image from 'next/image';

interface GalleryImageProps {
  src: string;
  alt: string;
  title: string;
  description: string;
}

export default function GalleryImage({ src, alt, title, description }: GalleryImageProps) {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    target.src = '/placeholder-product.svg';
  };

  return (
    <div className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300 flex items-center justify-center">
          <button className="opacity-0 group-hover:opacity-100 bg-white text-royal-green px-4 py-2 rounded-lg font-semibold transition-opacity duration-300">
            View Details
          </button>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-playfair font-bold text-royal-green mb-2">
          {title}
        </h3>
        <p className="text-gray-600">
          {description}
        </p>
      </div>
    </div>
  );
}
