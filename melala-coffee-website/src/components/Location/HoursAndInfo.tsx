'use client';

import BusinessHours from '../Common/BusinessHours';
import { paymentMethods } from '../../data/businessInfo';

interface HoursAndInfoProps {
  className?: string;
}

export default function HoursAndInfo({ className = '' }: HoursAndInfoProps) {
  const faqs = [
    {
      question: "Do you accept card payments?",
      answer: "We accept cash, Telebirr, CBE Mobile Banking, and bank transfers. We're working on adding card payment options soon."
    },
    {
      question: "Do you offer WiFi?",
      answer: "Yes! We provide free WiFi for all customers. Ask our staff for the password when you visit."
    },
    {
      question: "Can I bring my laptop to work?",
      answer: "Absolutely! We welcome remote workers and students. We have comfortable seating areas perfect for working or studying."
    },
    {
      question: "Do you cater events?",
      answer: "Yes, we offer catering services for coffee ceremonies and events. Contact us to discuss your requirements and pricing."
    },
    {
      question: "Can I buy coffee beans to take home?",
      answer: "Yes! We sell green beans, roasted beans, and ground coffee. All our beans are single-origin Ethiopian from trusted farmers."
    },
    {
      question: "Do you have vegetarian/vegan options?",
      answer: "Yes, we offer several vegan and vegetarian menu items. Look for the [V] and [DF] indicators on our menu."
    }
  ];

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Operating Hours */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
        <BusinessHours 
          showStatus={true}
          showTitle={true}
          className=""
          compact={false}
        />
      </div>

      {/* Payment Methods */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
        <h3 className="heading-sm text-primary-brown mb-4">Payment Methods</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {paymentMethods.map((method, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-secondary-cream rounded-lg">
              <div className="flex-shrink-0 p-2 bg-primary-brown text-white rounded-full">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-text-dark font-medium">{method}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-text-light">
          We&apos;re continuously working to add more convenient payment options for our customers.
        </p>
      </div>

      {/* Services */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
        <h3 className="heading-sm text-primary-brown mb-4">Our Services</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 p-1 bg-accent-green text-white rounded-full mt-0.5">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-text-dark">Traditional Coffee Ceremony</p>
                <p className="text-sm text-text-light">Authentic Ethiopian coffee experience</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 p-1 bg-accent-green text-white rounded-full mt-0.5">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-text-dark">Order Ahead</p>
                <p className="text-sm text-text-light">Call or message to pre-order</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 p-1 bg-accent-green text-white rounded-full mt-0.5">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-text-dark">Event Catering</p>
                <p className="text-sm text-text-light">Coffee ceremonies for special occasions</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 p-1 bg-accent-green text-white rounded-full mt-0.5">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-text-dark">Free WiFi</p>
                <p className="text-sm text-text-light">Perfect for remote work and study</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 p-1 bg-accent-green text-white rounded-full mt-0.5">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-text-dark">Coffee Bean Sales</p>
                <p className="text-sm text-text-light">Take home premium Ethiopian beans</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 p-1 bg-accent-green text-white rounded-full mt-0.5">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-text-dark">Cultural Experience</p>
                <p className="text-sm text-text-light">Learn about Ethiopian coffee culture</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
        <h3 className="heading-sm text-primary-brown mb-4">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details key={index} className="group">
              <summary className="flex items-center justify-between cursor-pointer p-3 bg-secondary-cream rounded-lg hover:bg-opacity-80 transition-colors">
                <h4 className="font-medium text-text-dark">{faq.question}</h4>
                <svg className="w-4 h-4 text-primary-brown transform group-open:rotate-180 transition-transform flex-shrink-0 ml-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </summary>
              <div className="mt-3 p-3 border-l-4 border-accent-green bg-gray-50">
                <p className="text-text-dark">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* Special Notes */}
      <div className="bg-amber-50 border border-amber-200 p-6 rounded-lg">
        <h3 className="heading-sm text-amber-800 mb-3 flex items-center gap-2">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          Important Information
        </h3>
        <div className="space-y-2 text-amber-800">
          <p className="flex items-start gap-2">
            <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>Hours may vary during Ethiopian holidays (Timkat, Meskel, Christmas, etc.)</span>
          </p>
          <p className="flex items-start gap-2">
            <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>Please call ahead during holidays or special occasions</span>
          </p>
          <p className="flex items-start gap-2">
            <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>Last orders are taken 30 minutes before closing</span>
          </p>
        </div>
      </div>
    </div>
  );
}