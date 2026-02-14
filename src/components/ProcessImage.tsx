'use client';

import Image from 'next/image';

interface ProcessImageProps {
  src: string;
  alt: string;
  step: number;
  title: string;
  description: string;
}

export default function ProcessImage({ src, alt, step, title, description }: ProcessImageProps) {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    target.src = '/placeholder-product.svg';
  };

  return (
    <div className="text-center">
      <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          onError={handleImageError}
        />
      </div>
      <h3 className="text-xl font-semibold text-royal-green mb-2">
        {step}. {title}
      </h3>
      <p className="text-gray-600">
        {description}
      </p>
    </div>
  );
}
