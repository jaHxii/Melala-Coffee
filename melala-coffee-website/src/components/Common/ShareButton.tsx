'use client';

import { useState } from 'react';

interface ShareButtonProps {
  title: string;
  text: string;
  url: string;
  className?: string;
}

export default function ShareButton({ title, text, url, className = '' }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (error) {
        console.error('Error copying to clipboard:', error);
      }
    }
  };

  return (
    <button
      onClick={handleShare}
      className={`inline-flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-accent-gold rounded-md ${className}`}
      aria-label="Share this content"
    >
      <span className="mr-2" aria-hidden="true">
        {copied ? '✓' : '🔗'}
      </span>
      {copied ? 'Copied!' : 'Share'}
    </button>
  );
}
