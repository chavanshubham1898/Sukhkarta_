import React, { useState } from 'react';
import { Camera, Users, Briefcase, Home, Heart, Palette, Download, Package, Star, Award, ChevronRight, Check, Sparkles, Zap, Clock, Image as ImageIcon, Video, Music, Gift, Eye } from 'lucide-react';
import pdf from "../../assets/Packages.pdf";

// Import background images (update these with your actual images)
const serviceBackgrounds = [
  "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
];

const packageBackgrounds = {
  basic1: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  basic2: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  premium: "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  luxurious: "https://images.unsplash.com/photo-1520854221256-17463ccb8b9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
};

const Services = () => {
  const [hoveredService, setHoveredService] = useState(null);
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  const handleViewSample = () => {
    // Open PDF in new tab
    window.open(pdf, '_blank');
  };

  const services = [
    {
      id: 1,
      icon: <Camera className="w-12 h-12" />,
      title: 'Portrait Photography',
      description: 'Professional portraits for individuals, families, and professionals.',
      features: ['Indoor/Outdoor Sessions', 'Multiple Outfit Changes', 'High-Resolution Digital Delivery', 'Professional Editing'],
      stats: ['100+ Sessions', '4.9/5 Rating'],
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-gradient-to-br from-blue-50 to-cyan-50',
      borderColor: 'border-blue-200'
    },
    {
      id: 2,
      icon: <Users className="w-12 h-12" />,
      title: 'Event Photography',
      description: 'Capture your special events with professional coverage.',
      features: ['Weddings & Receptions', 'Corporate Events', 'Birthday Celebrations', 'Full Event Coverage'],
      stats: ['200+ Events', '24Hr Delivery'],
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50',
      borderColor: 'border-purple-200'
    },
    {
      id: 3,
      icon: <Briefcase className="w-12 h-12" />,
      title: 'Product Photography',
      description: 'Showcase your products with stunning commercial photography.',
      features: ['E-commerce Catalog', 'Advertising Campaigns', '360° Product Views', 'Studio Lighting'],
      stats: ['500+ Products', 'Same Day Edit'],
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50',
      borderColor: 'border-green-200'
    },
    {
      id: 4,
      icon: <Video className="w-12 h-12" />,
      title: 'Videography Services',
      description: 'Professional video production for all your needs.',
      features: ['Cinematic Videos', 'Drone Coverage', '4K Resolution', 'Professional Editing'],
      stats: ['100+ Videos', 'Award Winning'],
      color: 'from-red-500 to-orange-500',
      bgColor: 'bg-gradient-to-br from-red-50 to-orange-50',
      borderColor: 'border-red-200'
    },
    {
      id: 5,
      icon: <Heart className="w-12 h-12" />,
      title: 'Wedding Photography',
      description: 'Beautiful coverage of your special day from start to finish.',
      features: ['Full Day Coverage', 'Premium Album Design', 'Engagement Sessions', '2 Photographers'],
      stats: ['150+ Weddings', '5-Star Reviews'],
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-gradient-to-br from-pink-50 to-rose-50',
      borderColor: 'border-pink-200'
    },
    {
      id: 6,
      icon: <Palette className="w-12 h-12" />,
      title: 'Photo Editing',
      description: 'Professional retouching and creative editing services.',
      features: ['Color Correction', 'Skin Retouching', 'Creative Effects', 'Background Removal'],
      stats: ['1000+ Edits', 'Fast Turnaround'],
      color: 'from-yellow-500 to-amber-500',
      bgColor: 'bg-gradient-to-br from-yellow-50 to-amber-50',
      borderColor: 'border-yellow-200'
    },
  ];

  const weddingPackages = [
    {
      name: 'BASIC PACKAGE 01',
      price: '₹82,500',
      icon: <Package className="w-8 h-8" />,
      features: [
        'Album 12x36 - 50 page (Cover Page Extra ₹1500)',
        'Cinematic Video (2 Reel + 1 Teaser + Main Vedic)',
        'Drone Coverage'
      ],
      color: 'from-blue-900/90 to-blue-800/90',
      borderColor: 'border-blue-400/30',
      textColor: 'text-blue-100',
      bgImage: packageBackgrounds.basic1,
      overlay: 'bg-gradient-to-br from-blue-900/85 to-blue-800/85'
    },
    {
      name: 'BASIC PACKAGE 02',
      price: '₹47,500',
      icon: <Package className="w-8 h-8" />,
      features: [
        'Album 12x36 - 50 Page',
        'Traditional Video (1 hr Video)'
      ],
      color: 'from-emerald-900/90 to-emerald-800/90',
      borderColor: 'border-emerald-400/30',
      textColor: 'text-emerald-100',
      bgImage: packageBackgrounds.basic2,
      overlay: 'bg-gradient-to-br from-emerald-900/85 to-emerald-800/85'
    },
    {
      name: 'PREMIUM PACKAGE',
      price: '₹1,00,000',
      icon: <Award className="w-8 h-8" />,
      features: [
        'Album 12x36 - 50 page',
        'Cinematic Video',
        'Traditional Video',
        'Drone Coverage'
      ],
      color: 'from-purple-900/90 to-purple-800/90',
      borderColor: 'border-purple-400/30',
      textColor: 'text-purple-100',
      bgImage: packageBackgrounds.premium,
      overlay: 'bg-gradient-to-br from-purple-900/85 to-purple-800/85'
    },
    {
      name: 'LUXURIOUS PACKAGE',
      price: '₹1,50,000',
      icon: <Star className="w-8 h-8" />,
      features: [
        'Album - 50 Page',
        'Cinematic Video',
        'Traditional Video',
        'Pre-Wedding (Photo + Video)',
        '20 Pages Pre-Wedding Album',
        'Cinematic Vedic',
        'Drone Coverage'
      ],
      color: 'from-amber-900/90 to-amber-800/90',
      borderColor: 'border-amber-400/30',
      textColor: 'text-amber-100',
      bgImage: packageBackgrounds.luxurious,
      overlay: 'bg-gradient-to-br from-amber-900/85 to-amber-800/85'
    }
  ];

  const preWeddingPackages = [
    {
      name: 'PREWEDDING PHOTO + VIDEO',
      price: '₹45,000',
      features: [
        'Album 12x36 - 20 page',
        'Cinematic Video'
      ]
    },
    {
      name: 'PREWEDDING PHOTO ONLY',
      price: '₹23,000',
      features: [
        'Album 12x36 - 30 page'
      ]
    }
  ];

  const albumPricing = [
    {
      size: '12x36',
      pages: '40 Page',
      price: '₹30,000',
      icon: <ImageIcon className="w-6 h-6" />
    },
    {
      size: '12x30',
      pages: '40 Page',
      price: '₹26,000',
      icon: <ImageIcon className="w-6 h-6" />
    }
  ];

  const specialFeatures = [
    { icon: <Zap className="w-5 h-5" />, text: "Same Day Edits" },
    { icon: <Clock className="w-5 h-5" />, text: "24/7 Support" },
    { icon: <Sparkles className="w-5 h-5" />, text: "Premium Quality" },
    { icon: <Gift className="w-5 h-5" />, text: "Free Consultation" }
  ];

  return (
    <section id="services" className="py-16 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Services Section */}
        <div className="text-center mb-16 relative">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-72 h-72 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">Services</span>
            </h1>

            <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto mb-8">
              Professional photography and videography services that capture life's most precious moments.
              We turn your memories into timeless art.
            </p>

            <div className="w-32 h-1.5 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 mx-auto rounded-full"></div>
          </div>

          {/* Special Features */}
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {specialFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-3 bg-white rounded-full shadow-lg border border-gray-100"
              >
                <div className="text-orange-500">
                  {feature.icon}
                </div>
                <span className="font-medium text-gray-700">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20 relative">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="relative group"
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
            >
              {/* Background Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 rounded-3xl blur-xl transition-opacity duration-500`}></div>

              {/* Main Card */}
              <div className={`relative z-10 ${service.bgColor} p-8 rounded-3xl shadow-xl border ${service.borderColor} transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 overflow-hidden`}>

                {/* Animated Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-10 group-hover:opacity-20 transition-opacity">
                  <div className={`w-full h-full bg-gradient-to-br ${service.color} rounded-full blur-2xl`}></div>
                </div>

                {/* Service Icon with Animation */}
                <div className="relative mb-6">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.color} text-white transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                    {service.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-orange-500" />
                  </div>
                </div>

                {/* Service Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:translate-x-2 transition-transform">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-gray-700 group-hover:translate-x-1 transition-transform duration-300"
                      style={{ transitionDelay: `${idx * 50}ms` }}
                    >
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Stats Badges */}
                <div className="flex gap-3 mb-8">
                  {service.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full text-sm font-medium text-gray-700 border border-gray-200"
                    >
                      {stat}
                    </div>
                  ))}
                </div>

                {/* Hover Image Preview */}
                {hoveredService === service.id && (
                  <div className="absolute inset-0 rounded-3xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-20"
                      style={{ backgroundImage: `url(${serviceBackgrounds[index]})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Services Stats Banner */}
        <div className="mb-20 bg-gradient-to-r from-gray-900 to-black rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">500+</div>
              <div className="text-gray-300">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">150+</div>
              <div className="text-gray-300">Weddings Captured</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">24/7</div>
              <div className="text-gray-300">Support Available</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">4.9★</div>
              <div className="text-gray-300">Customer Rating</div>
            </div>
          </div>
        </div>

        {/* Wedding Packages Section */}
        <div className="text-center mb-16 relative">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full">
              <Heart className="w-4 h-4 text-white" />
              <span className="text-white font-semibold text-sm">Special Packages</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Wedding <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Packages</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-2">
              Capture your special day with our comprehensive wedding photography packages
            </p>
            <div className="flex flex-col md:flex-row justify-center items-center gap-2 text-gray-700 mt-4">
              <span className="font-medium">Contact us:</span>
              <span className="text-lg font-semibold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">9209675817, 9226755818</span>
            </div>
            <div className="w-32 h-1.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 mx-auto mt-6 rounded-full"></div>
          </div>
        </div>

        {/* Album Pricing with Enhanced Design */}
        <div className="mb-12 bg-gradient-to-r from-pink-50 via-purple-50 to-indigo-50 rounded-3xl p-8 md:p-12 border border-pink-200 shadow-lg">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Premium <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Photo Albums</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {albumPricing.map((album, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="flex items-center justify-center mb-6">
                  <div className="p-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl text-white">
                    {album.icon}
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">{album.size}</div>
                  <div className="text-gray-600 mb-4">{album.pages}</div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    {album.price}
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <button
                    onClick={handleViewSample}
                    className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-lg hover:from-indigo-600 hover:to-purple-700 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Eye className="w-5 h-5" />
                    View Sample Album PDF
                  </button>
                  <p className="text-sm text-gray-500 text-center mt-2">
                    Click to preview album design samples
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Wedding Packages Grid with Background Images */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {weddingPackages.map((pkg, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${pkg.bgImage})` }}
              />

              {/* Gradient Overlay */}
              <div className={`absolute inset-0 ${pkg.overlay}`} />

              {/* Content */}
              <div className="relative z-10 p-8 min-h-[400px] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`${pkg.textColor} backdrop-blur-sm bg-white/10 p-3 rounded-full`}>
                      {pkg.icon}
                    </div>
                    <div className="text-3xl font-bold text-white bg-black/30 px-4 py-2 rounded-full backdrop-blur-sm">
                      {pkg.price}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-6 bg-black/30 px-4 py-2 rounded-lg inline-block backdrop-blur-sm">
                    {pkg.name}
                  </h3>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-white">
                        <div className="w-3 h-3 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="bg-black/30 backdrop-blur-sm px-3 py-1 rounded-lg">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* PDF Sample Button for Packages */}
                {/* <button
                  onClick={handleViewSample}
                  className={`w-full py-4 bg-white/20 backdrop-blur-md text-white font-bold rounded-xl border-2 border-white/30 hover:bg-white/30 hover:border-white/50 hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2`}
                >
                  <Eye className="w-5 h-5" />
                  View Package Details PDF
                </button> */}
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </div>
          ))}
        </div>

        {/* Pre-Wedding Packages */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Pre-Wedding <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Packages</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {preWeddingPackages.map((pkg, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-3xl shadow-lg group hover:shadow-xl transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400 via-red-400 to-pink-500 opacity-90"></div>
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-20"></div>

                <div className="relative z-10 p-8">
                  <div className="text-center mb-6">
                    <h4 className="text-xl font-bold text-white mb-3">{pkg.name}</h4>
                    <div className="text-2xl font-bold text-white bg-black/30 px-4 py-2 rounded-full inline-block">
                      {pkg.price}
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-white">
                        <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3"></div>
                        <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={handleViewSample}
                    className="w-full py-3 bg-white text-orange-600 font-bold rounded-lg hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
                  >
                    <Eye className="w-5 h-5" />
                     Pre-Wedding Samples
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Download PDF Section */}
        <div className="bg-gradient-to-r from-gray-900 to-black rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-r from-orange-500 to-red-500 rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Download className="w-10 h-10 text-white" />
            </div>

            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Download Complete <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">Price List</span>
            </h3>
            <p className="text-gray-300 text-lg mb-8">
              Get our detailed pricing PDF with all packages, specifications, and terms & conditions.
              Everything you need to plan your perfect photography experience.
            </p>

            <a
              href={pdf}
              download="Sukhkarta_Wedding_Packages.pdf"
              className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold text-lg rounded-full hover:shadow-2xl hover:shadow-yellow-500/30 transition-all duration-300 transform hover:-translate-y-1"
            >
              <Download className="w-6 h-6" />
              Download Price List PDF
            </a>

            <p className="text-gray-400 text-sm mt-6">
              File size: ~2MB • Updated: December 2023 • Includes all packages and pricing details
            </p>
          </div>
        </div>

        {/* Note Section */}
        <div className="mt-12 text-center">
          <p className="italic text-gray-600 text-lg">
            "We don't just take pictures, we preserve memories that last a lifetime."
          </p>
          <p className="text-sm mt-4 text-gray-500">
            * Travel and accommodation charges may apply for destination weddings
            • All packages include professional editing and digital delivery
          </p>
        </div>

        {/* PDF Preview Modal */}
        {showPdfPreview && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
              <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-900">Album Sample Preview</h3>
                <button
                  onClick={() => setShowPdfPreview(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              <div className="p-6">
                <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Download className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Opening PDF in new tab...</p>
                    <p className="text-sm text-gray-500 mt-2">
                      If PDF doesn't open automatically, <a href={pdf} className="text-blue-500 hover:underline">click here</a>
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-gray-200">
                <button
                  onClick={() => setShowPdfPreview(false)}
                  className="w-full py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white font-semibold rounded-lg"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;