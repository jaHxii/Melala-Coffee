'use client';

import { useEffect, useCallback } from 'react';

interface ImagePreloaderProps {
  images: string[];
  priority?: boolean;
  formats?: ('webp' | 'avif' | 'jpeg' | 'png')[];
}

const ImagePreloader = ({ images, priority = false, formats = ['webp', 'avif', 'jpeg'] }: ImagePreloaderProps) => {
  // Check browser support for modern image formats
  const checkFormatSupport = useCallback(async () => {
    const supportedFormats: Record<string, boolean> = {};
    
    if (typeof window === 'undefined') return supportedFormats;

    // Check WebP support
    const testWebP = () => {
      return new Promise<boolean>((resolve) => {
        const webP = new Image();
        webP.onload = webP.onerror = function () {
          resolve(webP.height === 2);
        };
        webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
      });
    };

    // Check AVIF support
    const testAVIF = () => {
      return new Promise<boolean>((resolve) => {
        const avif = new Image();
        avif.onload = avif.onerror = function () {
          resolve(avif.height === 2);
        };
        avif.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=';
      });
    };

    supportedFormats.webp = await testWebP();
    supportedFormats.avif = await testAVIF();
    supportedFormats.jpeg = true; // Always supported
    supportedFormats.png = true; // Always supported

    return supportedFormats;
  }, []);

  // Get optimal image format based on browser support
  const getOptimalImageSrc = useCallback((src: string, supportedFormats: Record<string, boolean>) => {
    const extension = src.split('.').pop()?.toLowerCase();
    
    // Try modern formats first if supported
    for (const format of formats) {
      if (supportedFormats[format] && format !== extension) {
        // For Next.js optimization, we'll rely on the built-in format conversion
        // Just return the original src and let Next.js handle format optimization
        return src;
      }
    }
    
    return src;
  }, [formats]);

  useEffect(() => {
    const preloadImages = async () => {
      if (typeof window === 'undefined' || images.length === 0) return;

      const supportedFormats = await checkFormatSupport();

      const preloadPromises = images.map(async (src) => {
        try {
          const optimizedSrc = getOptimalImageSrc(src, supportedFormats);
          
          // Create preload link for better browser optimization
          const link = document.createElement('link');
          link.rel = 'preload';
          link.as = 'image';
          link.href = optimizedSrc;
          link.fetchPriority = priority ? 'high' : 'low';
          
          // Add responsive sizes for better preloading
          link.imageSizes = '(max-width: 320px) 280px, (max-width: 420px) 400px, (max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw';
          
          // Add to head if not already present
          const existingLink = document.head.querySelector(`link[href="${optimizedSrc}"]`);
          if (!existingLink) {
            document.head.appendChild(link);
          }

          // Also create Image object for immediate cache population
          return new Promise<void>((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve();
            img.onerror = reject;
            
            // Set fetch priority if supported
            if ('fetchPriority' in img) {
              (img as HTMLImageElement & { fetchPriority: string }).fetchPriority = priority ? 'high' : 'low';
            }
            
            img.src = optimizedSrc;
          });
        } catch (error) {
          console.warn(`Failed to preload image: ${src}`, error);
        }
      });

      // Execute preloading
      try {
        await Promise.allSettled(preloadPromises);
        console.log(`✅ Preloaded ${images.length} images`);
      } catch (error) {
        console.warn('Some images failed to preload:', error);
      }
    };

    if (priority) {
      // Preload immediately for critical images
      preloadImages();
    } else {
      // Use requestIdleCallback for non-critical images
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(preloadImages, { timeout: 3000 });
      } else {
        // Fallback for browsers without requestIdleCallback
        setTimeout(preloadImages, 100);
      }
    }
  }, [images, priority, formats, getOptimalImageSrc, checkFormatSupport]);

  // This component doesn't render anything visible
  return null;
};

export default ImagePreloader;