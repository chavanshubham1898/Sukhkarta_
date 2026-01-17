import React from 'react';
import { Camera, Phone, Mail, MapPin, Instagram, Facebook, Youtube, Twitter, Heart, Award, Shield, Clock, MessageCircle } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Wedding Packages', href: '#wedding-packages' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  const servicesList = [
    'Wedding Photography',
    'Pre-Wedding Shoots',
    'Portrait Photography',
    'Event Coverage',
    'Product Photography',
    'Videography',
    'Photo Editing',
    'Album Design'
  ];

  const features = [
    { icon: <Award className="w-5 h-5" />, text: 'Award Winning' },
    { icon: <Shield className="w-5 h-5" />, text: 'Professional Team' },
    { icon: <Clock className="w-5 h-5" />, text: '24/7 Support' },
    { icon: <Heart className="w-5 h-5" />, text: 'Passionate Work' }
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Top Section with Newsletter */}
      {/* <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-2 gap-12">
           
            <div className="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 rounded-2xl p-8 border border-yellow-900/20">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-3 rounded-full">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Stay Updated</h3>
                  <p className="text-gray-300">Get exclusive offers and photography tips</p>
                </div>
              </div>
              <form className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="flex-1 px-4 py-3 bg-white/10 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent placeholder-gray-400"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all duration-300"
                  >
                    Subscribe
                  </button>
                </div>
                <p className="text-gray-400 text-sm">
                  By subscribing, you agree to our Privacy Policy
                </p>
              </form>
            </div>

            
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300">
                  <div className="text-yellow-400">
                    {feature.icon}
                  </div>
                  <span className="font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div> */}

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-2 rounded-lg">
                <Camera className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Sukhkarta</h2>
                <p className="text-yellow-400 font-medium">Photography</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Capturing life's precious moments with passion and creativity.
              Professional photography services for weddings, events, and portraits.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <Instagram className="w-5 h-5" />, color: 'from-pink-500 to-purple-500', href: '#' },
                { icon: <Facebook className="w-5 h-5" />, color: 'from-blue-500 to-blue-700', href: '#' },
                { icon: <Twitter className="w-5 h-5" />, color: 'from-sky-500 to-blue-400', href: '#' },
                { icon: <Youtube className="w-5 h-5" />, color: 'from-red-500 to-red-600', href: '#' }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`bg-gradient-to-r ${social.color} p-3 rounded-full hover:scale-110 hover:shadow-lg transition-all duration-300`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 pb-3 border-b border-gray-800">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6 pb-3 border-b border-gray-800">Our Services</h3>
            <ul className="space-y-3">
              {servicesList.map((service, index) => (
                <li key={index}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold mb-6 pb-3 border-b border-gray-800">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-400">Near City Center</p>
                  <p className="text-gray-300">Pune, Maharashtra 411001</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                <div>
                  <a href="tel:+919209675817" className="text-gray-300 hover:text-yellow-400 transition-colors">
                    +91 92096 75817
                  </a>
                  <a href="tel:+919226755818" className="block text-gray-300 hover:text-yellow-400 transition-colors">
                    +91 92267 55818
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-yellow-400 mt-1 flex-shrink-0" />
                <a href="mailto:info@sukhkarta.com" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  info@sukhkarta.com
                </a>
              </div>
            </div>

            {/* Business Hours */}
            <div className="pt-4 border-t border-gray-800">
              <h4 className="font-bold mb-2">Business Hours</h4>
              <div className="text-gray-400 space-y-1">
                <p>Mon - Sat: 9:00 AM - 8:00 PM</p>
                <p>Sun: 10:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: '500+', label: 'Happy Clients' },
              { number: '150+', label: 'Weddings' },
              { number: '1000+', label: 'Sessions' },
              { number: '15+', label: 'Years Experience' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-1">{stat.number}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Sukhkarta Photography. All rights reserved.
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                Cookies Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed WhatsApp Button */}
      <a
        href="https://wa.me/919209675817"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/30 hover:scale-110 transition-all duration-300 z-50 group"
      >
        <MessageCircle className="w-6 h-6" />
        <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-green-600 text-white px-3 py-1 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat on WhatsApp
        </div>
      </a>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 left-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-black p-3 rounded-full shadow-2xl hover:shadow-yellow-500/30 hover:scale-110 transition-all duration-300 z-50 group"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
        <div className="absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-yellow-500 text-black px-3 py-1 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Back to Top
        </div>
      </button>
    </footer>
  );
};

export default Footer;