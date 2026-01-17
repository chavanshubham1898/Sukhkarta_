import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Heart, Grid, Instagram, ExternalLink } from 'lucide-react';
import gallery1 from "../assets/galley-12.jpg";
import gallery2 from "../assets/gallery-13.jpg";
import gallery3 from "../assets/gallery-1.jpg"
import gallery4 from "../assets/gallery-5.jpg"
import gallery5 from "../assets/gallery-4.jpg"
import gallery6 from "../assets/gallery-10.jpg"
import gallery7 from "../assets/gallery-8.jpg"
import gallery8 from "../assets/gallery-6.jpg"
import gallery9 from "../assets/gallery-12.jpg"
import gallery10 from "../assets/gallery-3.jpg"
import gallery11 from "../assets/gallery-2.jpg"
import gallery12 from "../assets/gallery-10.jpg"

// Sample images - replace these with your actual image imports
const sampleImages = [
  { id: 1, src: [gallery1], category: 'wedding', title: 'Wedding Ceremony', liked: false, height: 'tall' },
  { id: 2, src: [gallery2], category: 'portrait', title: 'Portrait Session', liked: false, height: 'short' },
  { id: 3, src: [gallery3], category: 'event', title: 'Corporate Event', liked: false, height: 'medium' },
  { id: 4, src: [gallery4], category: 'commercial', title: 'Product Shoot', liked: false, height: 'tall' },
  { id: 5, src: [gallery5], category: 'wedding', title: 'Bridal Portraits', liked: false, height: 'short' },
  { id: 6, src: [gallery6], category: 'portrait', title: 'Family Portrait', liked: false, height: 'medium' },
  { id: 7, src: [gallery7], category: 'event', title: 'Birthday Celebration', liked: false, height: 'tall' },
  { id: 8, src: [gallery8], category: 'commercial', title: 'Fashion Shoot', liked: false, height: 'short' },
  { id: 9, src: [gallery9], category: 'wedding', title: 'Reception', liked: false, height: 'medium' },
  { id: 10, src: [gallery10], category: 'portrait', title: 'Engagement Shoot', liked: false, height: 'short' },
  { id: 11, src: [gallery11], category: 'event', title: 'Anniversary Party', liked: false, height: 'medium' },
  { id: 12, src: [gallery12], category: 'commercial', title: 'Brand Campaign', liked: false, height: 'short' },

];

const categories = ['all', 'wedding', 'portrait', 'event', 'commercial'];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [likedImages, setLikedImages] = useState({});
  const [masonryColumns, setMasonryColumns] = useState(3);

  // Filter images based on selected category
  const filteredImages = selectedCategory === 'all'
    ? sampleImages
    : sampleImages.filter(img => img.category === selectedCategory);

  // Organize images for masonry layout
  const organizeMasonryLayout = () => {
    const columns = Array.from({ length: masonryColumns }, () => []);

    filteredImages.forEach((image, index) => {
      columns[index % masonryColumns].push(image);
    });

    return columns;
  };

  // Handle responsive masonry columns
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setMasonryColumns(1);
      } else if (window.innerWidth < 1024) {
        setMasonryColumns(2);
      } else {
        setMasonryColumns(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const masonryColumnsData = organizeMasonryLayout();

  // Open lightbox
  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setCurrentImageIndex(index);
  };

  // Close lightbox
  const closeLightbox = () => {
    setSelectedImage(null);
  };

  // Navigate through images in lightbox
  const navigateImage = (direction) => {
    const images = filteredImages;
    let newIndex;

    if (direction === 'next') {
      newIndex = (currentImageIndex + 1) % images.length;
    } else {
      newIndex = (currentImageIndex - 1 + images.length) % images.length;
    }

    setCurrentImageIndex(newIndex);
    setSelectedImage(images[newIndex]);
  };

  // Toggle like on an image
  const toggleLike = (imageId, e) => {
    e.stopPropagation();
    setLikedImages(prev => ({
      ...prev,
      [imageId]: !prev[imageId]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-3">
            Our <span className="text-yellow-400">Gallery</span>
          </h1>
          <p className="text-gray-300 text-base md:text-lg max-w-3xl mx-auto">
            Explore our collection of stunning photographs capturing life's most precious moments
          </p>
          <div className="w-20 md:w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mt-4 md:mt-6"></div>
        </div>

        {/* Category Filters - Updated with smaller mobile buttons */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8 md:mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 md:px-6 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 uppercase tracking-wider ${selectedCategory === category
                ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Grid Layout */}
        <div className="flex gap-4 md:gap-6">
          {masonryColumnsData.map((column, columnIndex) => (
            <div key={columnIndex} className="flex-1 space-y-4 md:space-y-6">
              {column.map((image) => (
                <div
                  key={image.id}
                  className="group relative overflow-hidden rounded-xl md:rounded-2xl cursor-pointer transform transition-all duration-500 hover:scale-[1.02] hover:shadow-lg md:hover:shadow-2xl"
                  onClick={() => openLightbox(image, sampleImages.indexOf(image))}
                >
                  {/* Image Container with dynamic height - reduced for mobile */}
                  <div className={`relative overflow-hidden ${image.height === 'tall' ? 'h-[300px] md:h-[500px]' :
                    image.height === 'medium' ? 'h-[250px] md:h-[350px]' : 'h-[180px] md:h-[250px]'
                    }`}>
                    <img
                      src={image.src}
                      alt={image.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                        <h3 className="text-white text-sm md:text-xl font-semibold mb-1 md:mb-2">{image.title}</h3>
                        <div className="flex items-center justify-between">
                          <span className="text-yellow-400 text-xs md:text-sm font-medium uppercase tracking-wider">
                            {image.category}
                          </span>
                          <button
                            onClick={(e) => toggleLike(image.id, e)}
                            className="text-white hover:text-red-500 transition-colors"
                          >
                            <Heart
                              className={`w-4 h-4 md:w-5 md:h-5 ${likedImages[image.id] ? 'fill-red-500 text-red-500' : ''}`}
                            />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Quick Action Button */}
                    <div className="absolute top-2 md:top-4 right-2 md:right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="bg-black/50 backdrop-blur-sm p-1.5 md:p-2 rounded-full hover:bg-black/70 transition-colors">
                        <Maximize2 className="w-3 h-3 md:w-4 md:h-4 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredImages.length === 0 && (
          <div className="text-center py-12 md:py-20">
            <div className="text-gray-400 text-4xl md:text-6xl mb-3 md:mb-4">📷</div>
            <h3 className="text-xl md:text-2xl text-white mb-2">No images found</h3>
            <p className="text-gray-400 text-sm md:text-base">Try selecting a different category</p>
          </div>
        )}

        {/* See More Results Section - Updated mobile button sizes */}
        <div className="mt-12 md:mt-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl md:rounded-3xl p-4 md:p-8 border border-gray-700">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2 md:mb-3">
              See More Results
            </h2>
            <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto">
              Follow us on Instagram to see our latest work and behind-the-scenes content
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 max-w-4xl mx-auto">
            {/* Sukhkarta Wedding Instagram */}
            <div className="bg-gradient-to-br from-pink-900/30 to-rose-900/30 rounded-xl md:rounded-2xl p-4 md:p-6 border border-pink-800/30">
              <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center">
                  <Instagram className="w-4 h-4 md:w-6 md:h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white">Sukhkarta Wedding</h3>
                  <p className="text-gray-300 text-xs md:text-sm">@sukhkarta_wedding</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm md:text-base mb-4 md:mb-6">
                Dedicated to capturing the magic of weddings - from intimate ceremonies to grand celebrations.
              </p>
              <a
                href="https://instagram.com/sukhkarta_wedding"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 md:gap-2 px-4 py-2 md:px-6 md:py-3 bg-gradient-to-r from-pink-600 to-rose-600 text-white font-medium rounded-full hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 transform hover:-translate-y-1 text-xs md:text-sm"
              >
                <Instagram className="w-3 h-3 md:w-5 md:h-5" />
                Follow on Instagram
                <ExternalLink className="w-3 h-3 md:w-4 md:h-4" />
              </a>
            </div>

            {/* Sukhkarta Photos Instagram */}
            <div className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 rounded-xl md:rounded-2xl p-4 md:p-6 border border-amber-800/30">
              <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                  <Instagram className="w-4 h-4 md:w-6 md:h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white">Sukhkarta Photos</h3>
                  <p className="text-gray-300 text-xs md:text-sm">@sukhkarta_photos</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm md:text-base mb-4 md:mb-6">
                Showcasing our complete portfolio including portraits, events, and commercial photography.
              </p>
              <a
                href="https://instagram.com/sukhkarta_photos"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 md:gap-2 px-4 py-2 md:px-6 md:py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-medium rounded-full hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300 transform hover:-translate-y-1 text-xs md:text-sm"
              >
                <Instagram className="w-3 h-3 md:w-5 md:h-5" />
                Follow on Instagram
                <ExternalLink className="w-3 h-3 md:w-4 md:h-4" />
              </a>
            </div>
          </div>

          {/* Stats - Reduced size for mobile */}
          <div className="mt-6 md:mt-8 grid grid-cols-3 gap-2 md:gap-6 max-w-2xl mx-auto">
            <div className="bg-black/30 rounded-lg md:rounded-xl p-2 md:p-4 text-center border border-gray-700/50">
              <div className="text-lg md:text-2xl font-bold text-yellow-400 mb-1">2K+</div>
              <div className="text-gray-300 text-xs md:text-sm">Followers</div>
            </div>
            <div className="bg-black/30 rounded-lg md:rounded-xl p-2 md:p-4 text-center border border-gray-700/50">
              <div className="text-lg md:text-2xl font-bold text-yellow-400 mb-1">200+</div>
              <div className="text-gray-300 text-xs md:text-sm">Posts</div>
            </div>
            <div className="bg-black/30 rounded-lg md:rounded-xl p-2 md:p-4 text-center border border-gray-700/50">
              <div className="text-lg md:text-2xl font-bold text-yellow-400 mb-1">4.9★</div>
              <div className="text-gray-300 text-xs md:text-sm">Client Rating</div>
            </div>
          </div>
        </div>

        {/* Call to Action - Updated button size for mobile */}
        {/* <div className="mt-12 md:mt-16 text-center">
          <h2 className="text-2xl md:text-3xl font-serif text-white mb-3 md:mb-4">
            Want to See More?
          </h2>
          <p className="text-gray-300 text-sm md:text-base mb-6 md:mb-8 max-w-2xl mx-auto">
            Book a session with us to create your own beautiful memories that will last a lifetime.
          </p>
          <button className="px-6 py-2.5 md:px-8 md:py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold rounded-full hover:shadow-lg hover:shadow-yellow-500/30 transition-all duration-300 transform hover:-translate-y-1 text-sm md:text-base">
            Book a Session
          </button>
        </div> */}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm">
          <div className="relative w-full max-w-7xl mx-4">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-2 md:top-4 right-2 md:right-4 z-10 bg-black/50 backdrop-blur-sm p-2 md:p-3 rounded-full hover:bg-black/70 transition-colors"
            >
              <X className="w-4 h-4 md:w-6 md:h-6 text-white" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={() => navigateImage('prev')}
              className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 backdrop-blur-sm p-2 md:p-3 rounded-full hover:bg-black/70 transition-colors"
            >
              <ChevronLeft className="w-4 h-4 md:w-6 md:h-6 text-white" />
            </button>
            <button
              onClick={() => navigateImage('next')}
              className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 backdrop-blur-sm p-2 md:p-3 rounded-full hover:bg-black/70 transition-colors"
            >
              <ChevronRight className="w-4 h-4 md:w-6 md:h-6 text-white" />
            </button>

            {/* Image Display */}
            <div className="flex flex-col items-center">
              <div className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden rounded-lg md:rounded-2xl">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Image Info */}
              <div className="mt-4 md:mt-8 text-center max-w-4xl px-2">
                <h2 className="text-xl md:text-3xl font-bold text-white mb-1 md:mb-2">
                  {selectedImage.title}
                </h2>
                <div className="flex items-center justify-center gap-3 md:gap-6 text-gray-300 text-sm md:text-base">
                  <span className="text-yellow-400 font-medium uppercase tracking-wider">
                    {selectedImage.category}
                  </span>
                  <span>•</span>
                  <span>Image {currentImageIndex + 1} of {filteredImages.length}</span>
                </div>

                {/* Action Button */}
                <div className="flex justify-center gap-2 md:gap-4 mt-4 md:mt-6">
                  <button
                    onClick={() => toggleLike(selectedImage.id, { stopPropagation: () => { } })}
                    className={`flex items-center gap-1.5 md:gap-2 px-4 py-1.5 md:px-6 md:py-2 rounded-full transition-all text-sm md:text-base ${likedImages[selectedImage.id]
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      }`}
                  >
                    <Heart
                      className={`w-3 h-3 md:w-5 md:h-5 ${likedImages[selectedImage.id] ? 'fill-white' : ''}`}
                    />
                    {likedImages[selectedImage.id] ? 'Liked' : 'Like'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .flex > div > div {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }

        /* Staggered animations for masonry items */
        .flex > div:nth-child(1) > div:nth-child(1) { animation-delay: 0.1s; }
        .flex > div:nth-child(2) > div:nth-child(1) { animation-delay: 0.2s; }
        .flex > div:nth-child(3) > div:nth-child(1) { animation-delay: 0.3s; }
        .flex > div:nth-child(1) > div:nth-child(2) { animation-delay: 0.4s; }
        .flex > div:nth-child(2) > div:nth-child(2) { animation-delay: 0.5s; }
        .flex > div:nth-child(3) > div:nth-child(2) { animation-delay: 0.6s; }
        .flex > div:nth-child(1) > div:nth-child(3) { animation-delay: 0.7s; }
        .flex > div:nth-child(2) > div:nth-child(3) { animation-delay: 0.8s; }
        .flex > div:nth-child(3) > div:nth-child(3) { animation-delay: 0.9s; }

        /* Smooth image loading */
        img {
          transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #1f2937;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #f59e0b, #f97316);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #d97706, #ea580c);
        }
      `}</style>
    </div>
  );
};

export default Gallery;