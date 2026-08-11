'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  quality?: number;
  sizes?: string;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  loading?: 'lazy' | 'eager';
  onLoad?: () => void;
  onError?: () => void;
  unoptimized?: boolean;
  fetchPriority?: 'high' | 'low' | 'auto';
}

const OptimizedImage = ({
  src,
  alt,
  className = '',
  fill = false,
  width,
  height,
  priority = false,
  quality = 80,
  sizes,
  placeholder = 'blur',
  blurDataURL = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q==",
  loading = 'lazy',
  onLoad,
  onError,
  unoptimized = false,
  fetchPriority = 'auto'
}: OptimizedImageProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(priority);

  // Intersection Observer for lazy loading optimization
  useEffect(() => {
    if (priority || isIntersecting) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsIntersecting(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: '50px', // Start loading 50px before image enters viewport
        threshold: 0
      }
    );

    const imageElement = document.querySelector(`[data-src="${src}"]`);
    if (imageElement) {
      observer.observe(imageElement);
    }

    return () => observer.disconnect();
  }, [priority, src, isIntersecting]);

  const handleLoad = () => {
    setIsLoading(false);
    onLoad?.();
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
    onError?.();
  };

  // Enhanced responsive sizes based on common breakpoints
  const defaultSizes = sizes || (fill 
    ? "100vw" 
    : "(max-width: 320px) 280px, (max-width: 420px) 400px, (max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1200px) 33vw, 400px"
  );

  // Optimize quality based on network conditions and device
  const optimizedQuality = (() => {
    if (quality !== 80) return quality; // Respect explicitly set quality
    
    // Lower quality for slow connections
    if (typeof navigator !== 'undefined' && 'connection' in navigator) {
      const connection = (navigator as Navigator & { connection?: { effectiveType?: string } }).connection;
      if (connection?.effectiveType === '2g' || connection?.effectiveType === 'slow-2g') {
        return 60;
      }
      if (connection?.effectiveType === '3g') {
        return 70;
      }
    }
    
    return 85; // Higher quality for good connections
  })();

  const imageProps = {
    src,
    alt,
    className: `${className} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`,
    quality: optimizedQuality,
    sizes: defaultSizes,
    placeholder,
    blurDataURL,
    loading: priority ? 'eager' as const : loading,
    onLoad: handleLoad,
    onError: handleError,
    unoptimized,
    'data-src': src,
    ...(fill ? { fill: true } : { width, height })
  };

  // Add fetchPriority for supported browsers
  if (typeof window !== 'undefined' && 'fetchPriority' in HTMLImageElement.prototype) {
    (imageProps as typeof imageProps & { fetchPriority: string }).fetchPriority = fetchPriority;
  }

  if (hasError) {
    return (
      <div className={`${className} bg-gradient-to-br from-primary-brown to-amber-800 flex items-center justify-center`}>
        <div className="text-center text-white p-4">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-2 mx-auto">
            <span className="text-2xl">☕</span>
          </div>
          <p className="text-xs opacity-80">Image not available</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {priority && (
        <link
          rel="preload"
          as="image"
          href={src}
          imageSizes={defaultSizes}
        />
      )}
      <Image {...imageProps} alt={alt} priority={priority} />
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
          <div className="text-gray-400">Loading...</div>
        </div>
      )}
    </>
  );
};

export default OptimizedImage;