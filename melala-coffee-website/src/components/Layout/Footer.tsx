import Link from 'next/link';
import { businessInfo } from '@/data/businessInfo';
import NewsletterSignup from '../Common/NewsletterSignup';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    {
      name: 'Facebook',
      url: `https://facebook.com/${businessInfo.contact.social.facebook}`,
      icon: '📘',
      enabled: !!businessInfo.contact.social.facebook
    },
    {
      name: 'Instagram',
      url: `https://instagram.com/${businessInfo.contact.social.instagram}`,
      icon: '📷',
      enabled: !!businessInfo.contact.social.instagram
    },
    {
      name: 'Telegram',
      url: `https://t.me/${businessInfo.contact.social.telegram}`,
      icon: '✈️',
      enabled: !!businessInfo.contact.social.telegram
    },
    {
      name: 'TikTok',
      url: `https://tiktok.com/@${businessInfo.contact.social.tiktok}`,
      icon: '🎵',
      enabled: !!businessInfo.contact.social.tiktok
    }
  ];

  const paymentMethods = [
    'Cash',
    'Telebirr',
    'CBE Birr',
    'Mobile Banking'
  ];

  const quickLinks = [
    { href: '/menu', label: 'Menu' },
    { href: '/about', label: 'About Us' },
    { href: '/location', label: 'Location' },
    { href: '/order', label: 'Order Ahead' }
  ];

  return (
    <footer className="bg-text-dark text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Business Information */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-xl font-bold mb-2">
                {businessInfo.name.english}
              </h3>
              <p className="ethiopic-text text-accent-gold text-lg mb-4">
                {businessInfo.name.amharic}
              </p>
              <p className="text-gray-300 leading-relaxed">
                {businessInfo.description.mission}
              </p>
            </div>

            {/* Contact Information */}
            <div className="space-y-2">
              <h4 className="font-semibold text-lg mb-3">Contact Us</h4>
              <div className="space-y-2 text-gray-300">
                <p>
                  📍 {businessInfo.address.full}
                </p>
                <p>
                  <a
                    href={`tel:${businessInfo.contact.phone}`}
                    className="hover:text-accent-gold transition-colors duration-200 focus:outline-none focus:text-accent-gold focus:underline"
                    aria-label={`Call us at ${businessInfo.contact.displayPhone}`}
                  >
                    📞 {businessInfo.contact.displayPhone}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${businessInfo.contact.email}`}
                    className="hover:text-accent-gold transition-colors duration-200 focus:outline-none focus:text-accent-gold focus:underline"
                  >
                    ✉️ {businessInfo.contact.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Operating Hours */}
          <div>
            <h4 className="font-semibold text-lg mb-3">Operating Hours</h4>
            <div className="space-y-1 text-gray-300">
              <div className="flex justify-between">
                <span>Monday - Sunday:</span>
                <span>7:00 AM - 10:00 PM</span>
              </div>
              <p className="text-sm mt-2 text-accent-gold">
                Hours may vary on holidays
              </p>
            </div>

            {/* Payment Methods */}
            <div className="mt-6">
              <h4 className="font-semibold text-lg mb-3">Payment Methods</h4>
              <div className="grid grid-cols-2 gap-2 text-gray-300 text-sm">
                {paymentMethods.map((method) => (
                  <div key={method} className="flex items-center">
                    <span className="mr-2">💳</span>
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links & Social Media */}
          <div>
            <h4 className="font-semibold text-lg mb-3">Quick Links</h4>
            <nav className="space-y-2 mb-6" role="navigation" aria-label="Footer navigation">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-gray-300 hover:text-accent-gold transition-colors duration-200 focus:outline-none focus:text-accent-gold focus:underline"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Social Media Links */}
            <div>
              <h4 className="font-semibold text-lg mb-3">Follow Us</h4>
              <div className="flex space-x-4">
                {socialLinks
                  .filter(link => link.enabled)
                  .map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-2xl hover:text-accent-gold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent-gold rounded-md p-1"
                      aria-label={`Follow us on ${social.name}`}
                    >
                      <span role="img" aria-hidden="true">{social.icon}</span>
                    </a>
                  ))}
              </div>
              
              {socialLinks.filter(link => link.enabled).length === 0 && (
                <p className="text-gray-400 text-sm">
                  Social media links coming soon!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-8 border-t border-gray-600 pt-8 max-w-3xl mx-auto">
          <NewsletterSignup />
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-600 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300 text-sm">
              © {currentYear} {businessInfo.name.english}. All rights reserved.
            </div>
            
            <div className="text-gray-300 text-sm text-center md:text-right">
              <p>Authentic Ethiopian Coffee Culture</p>
              <p className="ethiopic-text text-accent-gold">
                የኢትዮጵያ ቡና ባህል
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}