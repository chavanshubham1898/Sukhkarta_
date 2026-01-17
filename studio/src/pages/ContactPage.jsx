import React from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Camera, Users, Heart, Star, Award, Video, Palette, MessageCircle } from 'lucide-react';

const ContactPage = () => {
  const services = [
    { icon: <Camera className="w-6 h-6" />, name: "Wedding Photography" },
    { icon: <Heart className="w-6 h-6" />, name: "Pre-Wedding Shoots" },
    { icon: <Users className="w-6 h-6" />, name: "Portrait Sessions" },
    { icon: <Video className="w-6 h-6" />, name: "Videography" },
    { icon: <Palette className="w-6 h-6" />, name: "Photo Editing" },
    { icon: <Award className="w-6 h-6" />, name: "Premium Albums" }
  ];

  const achievements = [
    { number: "500+", label: "Happy Clients" },
    { number: "150+", label: "Weddings Captured" },
    { number: "15+", label: "Years Experience" },
    { number: "4.9★", label: "Customer Rating" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section with Visual Appeal */}
        <div className="text-center mb-16 relative">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full">
              <MessageCircle className="w-4 h-4 text-white" />
              <span className="text-white font-semibold text-sm">Get in Touch</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Contact <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">Us</span>
            </h1>
            <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Let's create something beautiful together. Reach out to discuss your photography needs.
            </p>
            <div className="w-32 h-1.5 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 mx-auto rounded-full"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Contact Information with Enhanced Design */}
          <div className="space-y-8">
            {/* Main Contact Card */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-full -translate-y-32 translate-x-32 opacity-30"></div>

              <div className="relative z-10">
                <div className="mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Sukhkarta Photography</h2>
                  <p className="text-gray-600 text-lg">Capturing moments that last forever</p>
                </div>

                {/* Contact Details with Icons */}
                <div className="space-y-8">
                  {/* Address Section */}
                  <div className="group flex items-start space-x-5 p-4 rounded-2xl hover:bg-yellow-50 transition-all duration-300">
                    <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-4 rounded-xl text-white group-hover:scale-110 transition-transform duration-300">
                      <MapPin className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-lg mb-2">Studio Address</h3>
                      <p className="text-gray-600 leading-relaxed">
                        <span className="font-medium text-gray-900">Sukhkarta Photography Studio</span><br />
                        Near City Center, Prime Location<br />
                        Pune, Maharashtra 411001<br />
                        India
                      </p>
                      <a
                        href="https://maps.google.com/?q=Sukhkarta+Photography+Studio+Pune"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-yellow-600 hover:text-orange-600 font-medium mt-3 transition-colors"
                      >
                        View on Google Maps
                        <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                      </a>
                    </div>
                  </div>

                  {/* Phone Numbers Section */}
                  <div className="group flex items-start space-x-5 p-4 rounded-2xl hover:bg-green-50 transition-all duration-300">
                    <div className="bg-gradient-to-br from-green-400 to-emerald-500 p-4 rounded-xl text-white group-hover:scale-110 transition-transform duration-300">
                      <Phone className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-lg mb-3">Call Us Anytime</h3>
                      <div className="space-y-3">
                        <a
                          href="tel:+919209675817"
                          className="block text-2xl font-bold text-gray-900 hover:text-green-600 ransform hover:translate-x-2 transition-transform duration-300"
                        >
                          +91 92096 75817
                        </a>
                        <a
                          href="tel:+919226755818"
                          className="block text-2xl font-bold text-gray-900 hover:text-green-600 transform hover:translate-x-2 transition-transform duration-300"
                        >
                          +91 92267 55818
                        </a>
                      </div>
                      <p className="text-gray-500 text-sm mt-3">Available 24/7 for urgent inquiries</p>
                    </div>
                  </div>

                  {/* Email Section */}
                  <div className="group flex items-start space-x-5 p-4 rounded-2xl hover:bg-blue-50 transition-all duration-300">
                    <div className="bg-gradient-to-br from-blue-400 to-cyan-500 p-4 rounded-xl text-white group-hover:scale-110 transition-transform duration-300">
                      <Mail className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-lg mb-2">Email Us</h3>
                      <a
                        href="mailto:info@sukhkarta.com"
                        className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent hover:from-blue-700 hover:to-cyan-700 transition-all duration-300"
                      >
                        info@sukhkarta.com
                      </a>
                      <p className="text-gray-500 text-sm mt-3">We reply within 24 hours</p>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div className="group flex items-start space-x-5 p-4 rounded-2xl hover:bg-purple-50 transition-all duration-300">
                    <div className="bg-gradient-to-br from-purple-400 to-pink-500 p-4 rounded-xl text-white group-hover:scale-110 transition-transform duration-300">
                      <Clock className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-lg mb-2">Studio Hours</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Monday - Saturday:</span>
                          <span className="font-medium text-gray-900">9:00 AM - 8:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Sunday:</span>
                          <span className="font-medium text-gray-900">10:00 AM - 6:00 PM</span>
                        </div>
                      </div>
                      <div className="mt-4 px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                        <p className="text-purple-600 font-medium text-sm">* By appointment only for consultations</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                {/* <div className="mt-10 pt-8 border-t border-gray-200">
                  <h3 className="font-bold text-gray-900 text-lg mb-5">Connect With Us</h3>
                  <div className="flex gap-4">
                    <a
                      href="#"
                      className="flex-1 bg-gradient-to-br from-pink-500 to-purple-500 text-white p-4 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 flex flex-col items-center justify-center"
                    >
                      <Instagram className="w-6 h-6 mb-2" />
                      <span className="font-medium">Instagram</span>
                    </a>
                    <a
                      href="#"
                      className="flex-1 bg-gradient-to-br from-blue-500 to-blue-700 text-white p-4 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 flex flex-col items-center justify-center"
                    >
                      <Facebook className="w-6 h-6 mb-2" />
                      <span className="font-medium">Facebook</span>
                    </a>
                    <a
                      href="#"
                      className="flex-1 bg-gradient-to-br from-red-500 to-pink-500 text-white p-4 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 flex flex-col items-center justify-center"
                    >
                      <MessageCircle className="w-6 h-6 mb-2" />
                      <span className="font-medium">WhatsApp</span>
                    </a>
                  </div>
                </div> */}
              </div>
            </div>

            {/* Services Offered Card */}
            {/* <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6 text-center">Our Photography Services</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/20 hover:scale-105 transition-all duration-300 border border-white/10"
                  >
                    <div className="text-yellow-400 mb-2 flex justify-center">
                      {service.icon}
                    </div>
                    <p className="text-sm font-medium">{service.name}</p>
                  </div>
                ))}
              </div>
            </div> */}
          </div>

          {/* Right Side - Visual Section */}
          <div className="space-y-8">
            {/* Main Image Card */}
            <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
              <div
                className="h-[400px] bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{
                  backgroundImage: 'url("https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80")'
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-3xl font-bold text-white mb-3">Visit Our Creative Studio</h3>
                  <p className="text-gray-200 text-lg mb-4">
                    Experience our state-of-the-art photography setup, see our portfolio, and meet our creative team.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                    <span className="text-yellow-300 font-medium">Open for studio visits by appointment</span>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              {/* <div className="absolute top-6 right-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                Award Winning Studio
              </div> */}
            </div>

            {/* Achievements Grid */}
            {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center group"
                >
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors">
                    {achievement.number}
                  </div>
                  <div className="text-gray-600 font-medium">{achievement.label}</div>
                  <div className="mt-3 h-1 w-12 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              ))}
            </div> */}

            {/* Quick Contact Card */}
            <div className="bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 rounded-3xl p-8 border border-yellow-200 shadow-xl">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-3 rounded-full mr-4">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Quick Contact</h3>
                  <p className="text-gray-600">Call us directly for immediate assistance</p>
                </div>
              </div>

              <div className="space-y-4">
                <a
                  href="tel:+919209675817"
                  className="block w-full py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-lg font-bold rounded-xl hover:shadow-lg hover:shadow-yellow-500/30 hover:scale-105 transition-all duration-300 text-center"
                >
                  Call Primary: 9209675817
                </a>
                <a
                  href="tel:+919226755818"
                  className="block w-full py-4 bg-white text-gray-900 text-lg font-bold rounded-xl border-2 border-yellow-300 hover:border-orange-400 hover:bg-orange-50 hover:scale-105 transition-all duration-300 text-center"
                >
                  Call Secondary: 9226755818
                </a>
              </div>

              <div className="mt-6 pt-6 border-t border-yellow-200">
                <p className="text-gray-600 text-center">
                  <span className="font-medium text-gray-900">Emergency Wedding Bookings:</span><br />
                  Available 24/7 for last-minute wedding photography requests
                </p>
              </div>
            </div>

            {/* Map Visualization */}
            {/* <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center mb-6">
                <MapPin className="w-8 h-8 text-yellow-600 mr-3" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Find Our Studio</h3>
                  <p className="text-gray-600">Located in the heart of Pune</p>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden h-64">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg">
                    <MapPin className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
                    <h4 className="font-bold text-gray-900 text-lg mb-1">Sukhkarta Studio</h4>
                    <p className="text-gray-600">Near City Center, Pune</p>
                    <p className="text-gray-500 text-sm mt-2">Maharashtra, India 411001</p>
                  </div>
                </div> */}

            {/* Decorative Elements */}
            {/* <div className="absolute top-4 left-4 w-4 h-4 bg-yellow-400 rounded-full"></div>
                <div className="absolute top-4 right-4 w-4 h-4 bg-orange-400 rounded-full"></div>
                <div className="absolute bottom-4 left-4 w-4 h-4 bg-red-400 rounded-full"></div>
                <div className="absolute bottom-4 right-4 w-4 h-4 bg-yellow-500 rounded-full"></div>
              </div> */}
            {/* 
              <div className="mt-6">
                <a
                  href="https://maps.google.com/?q=Sukhkarta+Photography+Studio+Pune"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white font-bold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  <MapPin className="w-5 h-5 mr-2" />
                  Open in Google Maps
                </a>
              </div>
            </div> */}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 relative overflow-hidden rounded-3xl">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500"></div>
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-20"></div>

          <div className="relative z-10 p-8 md:p-12 text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Capture Your Story?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Contact us today for a free consultation. Let's discuss your vision and create timeless memories together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+919209675817"
                className="px-8 py-4 bg-white text-gray-900 font-bold rounded-full hover:bg-gray-100 hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                Call Now
              </a>
              {/* <a
                href="mailto:info@sukhkarta.com"
                className="px-8 py-4 bg-black/30 backdrop-blur-sm text-white font-bold rounded-full border-2 border-white/30 hover:bg-white/20 hover:border-white hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                ✉️ Send Email
              </a> */}
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        {/* <div className="mt-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-10">Common Questions</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                q: "How soon should I book my wedding photography?",
                a: "We recommend booking at least 6-8 months in advance for weddings to ensure availability."
              },
              {
                q: "Do you offer pre-wedding shoot packages?",
                a: "Yes! We have exclusive pre-wedding packages starting at ₹23,000. View our services page for details."
              },
              {
                q: "Can I visit your studio before booking?",
                a: "Absolutely! We welcome studio visits by appointment to showcase our portfolio and equipment."
              },
              {
                q: "What's included in your photography packages?",
                a: "All packages include professional photography, editing, digital copies, and consultation. Additional services vary by package."
              }
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-yellow-100 to-orange-100 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <span className="text-yellow-600 font-bold text-lg">Q</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-lg mb-3">{faq.q}</h4>
                    <p className="text-gray-600">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default ContactPage;