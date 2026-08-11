'use client';

import { useState } from 'react';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <div className="bg-primary-brown p-6 rounded-lg shadow-lg border border-accent-gold/20 mt-8">
      <h4 className="font-semibold text-lg mb-2 text-white">Join Our Coffee Community</h4>
      <p className="text-gray-300 text-sm mb-4">
        Subscribe to get updates on new beans, traditional ceremony events, and exclusive offers.
      </p>
      
      {status === 'success' ? (
        <div className="bg-green-100 text-green-800 p-3 rounded-md text-sm" role="alert">
          Thank you for subscribing! We&apos;ll be in touch soon.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            aria-required="true"
            aria-invalid={status === 'error' ? 'true' : 'false'}
            className="flex-grow px-4 py-2 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-accent-gold"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="bg-accent-gold hover:bg-yellow-600 text-primary-brown font-semibold px-4 py-2 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white disabled:opacity-70"
            aria-live="polite"
          >
            {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>
      )}
      {status === 'error' && (
        <p className="text-red-400 text-sm mt-2" role="alert">
          Something went wrong. Please try again.
        </p>
      )}
    </div>
  );
}
