'use client';

import { businessInfo } from '@/data/businessInfo';
import { Phone, MessageSquare, Clock, CheckCircle } from 'lucide-react';

export default function OrderInstructions() {
  const phoneNumber = businessInfo.contact.displayPhone;
  const fullPhoneNumber = businessInfo.contact.phone;

  const handlePhoneClick = () => {
    window.location.href = `tel:${fullPhoneNumber}`;
  };

  const handleTelegramClick = () => {
    // For now, open Telegram app or web version
    // In the future, this could link to a specific Telegram bot or number
    if (businessInfo.contact.social.telegram) {
      window.open(`https://t.me/${businessInfo.contact.social.telegram}`, '_blank');
    } else {
      // Fallback to general Telegram web
      window.open('https://web.telegram.org/', '_blank');
    }
  };

  const orderSteps = [
    {
      step: 1,
      title: "Browse Our Menu",
      description: "Check out our full menu to see all available items and prices",
      action: "View Menu",
      href: "/menu"
    },
    {
      step: 2,
      title: "Call to Order",
      description: "Call us directly to place your order with our friendly staff",
      action: phoneNumber,
      onClick: handlePhoneClick,
      icon: Phone
    },
    {
      step: 3,
      title: "Pick Your Time",
      description: "Let us know when you'd like to pick up your order (typically ready in 10-15 minutes)",
      icon: Clock
    },
    {
      step: 4,
      title: "Enjoy Your Coffee",
      description: "Pick up your freshly prepared order and enjoy authentic Ethiopian coffee",
      icon: CheckCircle
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="heading-lg text-primary-brown mb-4">
          Order Ahead & Skip the Wait
        </h1>
        <p className="text-lg text-text-light max-w-2xl mx-auto">
          Place your order in advance for quick pickup. Perfect for busy mornings or when you want your coffee ready when you arrive.
        </p>
      </div>

      {/* Ordering Methods */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {/* Phone Orders */}
        <div className="bg-white rounded-lg border-2 border-primary-brown/10 p-8 text-center hover:border-primary-brown/20 transition-colors">
          <div className="w-16 h-16 bg-primary-brown/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Phone className="w-8 h-8 text-primary-brown" />
          </div>
          <h3 className="heading-sm text-primary-brown mb-3">Call to Order</h3>
          <p className="text-text-light mb-6">
            Call us directly to place your order. Our staff will help you choose the perfect coffee and snacks.
          </p>
          <button
            onClick={handlePhoneClick}
            className="bg-primary-brown text-white px-8 py-4 rounded-lg text-xl font-semibold hover:bg-primary-brown/90 transition-colors w-full mb-2"
          >
            {phoneNumber}
          </button>
          <p className="text-sm text-text-light">Tap to call on mobile</p>
        </div>

        {/* Telegram Orders */}
        <div className="bg-white rounded-lg border-2 border-accent-blue/10 p-8 text-center hover:border-accent-blue/20 transition-colors">
          <div className="w-16 h-16 bg-accent-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-8 h-8 text-accent-blue" />
          </div>
          <h3 className="heading-sm text-primary-brown mb-3">Message on Telegram</h3>
          <p className="text-text-light mb-6">
            Send us a message on Telegram with your order details for a convenient ordering experience.
          </p>
          <button
            onClick={handleTelegramClick}
            className="bg-accent-blue text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent-blue/90 transition-colors w-full mb-2"
          >
            Order on Telegram
          </button>
          <p className="text-sm text-text-light">Coming soon - Direct Telegram ordering</p>
        </div>
      </div>

      {/* Step-by-step Process */}
      <div className="bg-secondary-cream/50 rounded-xl p-8">
        <h2 className="heading-md text-primary-brown text-center mb-8">
          How to Order Ahead
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {orderSteps.map((step, index) => (
            <div key={step.step} className="text-center">
              {/* Step Number */}
              <div className="w-12 h-12 bg-primary-brown text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                {step.step}
              </div>
              
              {/* Icon */}
              {step.icon && (
                <div className="w-8 h-8 text-primary-brown mx-auto mb-3">
                  <step.icon className="w-full h-full" />
                </div>
              )}
              
              {/* Content */}
              <h3 className="font-semibold text-primary-brown mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-text-light mb-4">
                {step.description}
              </p>
              
              {/* Action Button/Link */}
              {step.href && (
                <a
                  href={step.href}
                  className="inline-block bg-primary-brown text-white px-4 py-2 rounded text-sm font-medium hover:bg-primary-brown/90 transition-colors"
                >
                  {step.action}
                </a>
              )}
              
              {step.onClick && (
                <button
                  onClick={step.onClick}
                  className="bg-primary-brown text-white px-4 py-2 rounded text-sm font-medium hover:bg-primary-brown/90 transition-colors"
                >
                  {step.action}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Additional Information */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="text-center p-6 bg-white rounded-lg border border-gray-100">
          <Clock className="w-8 h-8 text-primary-brown mx-auto mb-3" />
          <h3 className="font-semibold text-primary-brown mb-2">Quick Preparation</h3>
          <p className="text-sm text-text-light">
            Most orders ready in 10-15 minutes during regular hours
          </p>
        </div>
        
        <div className="text-center p-6 bg-white rounded-lg border border-gray-100">
          <Phone className="w-8 h-8 text-primary-brown mx-auto mb-3" />
          <h3 className="font-semibold text-primary-brown mb-2">Personal Service</h3>
          <p className="text-sm text-text-light">
            Speak directly with our staff for recommendations and custom orders
          </p>
        </div>
        
        <div className="text-center p-6 bg-white rounded-lg border border-gray-100">
          <CheckCircle className="w-8 h-8 text-primary-brown mx-auto mb-3" />
          <h3 className="font-semibold text-primary-brown mb-2">Fresh & Hot</h3>
          <p className="text-sm text-text-light">
            Every order prepared fresh when you place it, not sitting around
          </p>
        </div>
      </div>
    </div>
  );
}