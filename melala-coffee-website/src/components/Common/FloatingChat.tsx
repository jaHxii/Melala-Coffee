'use client';

import { useSyncExternalStore } from 'react';
import { businessInfo } from '@/data/businessInfo';

const emptySubscribe = () => () => {};

export default function FloatingChat() {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const telegramHandle = businessInfo.contact?.social?.telegram;

  if (!mounted || !telegramHandle) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <a
        href={`https://t.me/${telegramHandle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-[#0088cc] text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#0088cc]/50"
        aria-label="Chat with us on Telegram"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="28" 
          height="28" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="22" y1="2" x2="11" y2="13"></line>
          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
        </svg>
      </a>
    </div>
  );
}
