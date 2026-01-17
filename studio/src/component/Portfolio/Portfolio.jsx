import React, { useState } from 'react';
import { ZoomIn } from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const portfolioItems = [
    { id: 1, category: 'portrait', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop' },
    { id: 2, category: 'wedding', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w-800&auto=format&fit=crop' },
    { id: 3, category: 'product', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&auto=format&fit=crop' },
    { id: 4, category: 'event', image: 'https://images.unsplash.com/photo-1492684223066-e9e4aab4d25e?w=800&auto=format&fit=crop' },
    { id: 5, category: 'portrait', image: 'https://images.unsplash.com/photo-1494790108755-2616b786d4d3?w=800&auto=format&fit=crop' },
    { id: 6, category: 'real-estate', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop' },
    { id: 7, category: 'wedding', image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800&auto=format&fit=crop' },
    { id: 8, category: 'product', image: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?w=800&auto=format&fit=crop' },
  ];

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'portrait', label: 'Portrait' },
    { id: 'wedding', label: 'Wedding' },
    { id: 'product', label: 'Product' },
    { id: 'event', label: 'Event' },
    { id: 'real-estate', label: 'Real Estate' },
  ];

  const filteredItems = activeFilter === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Portfolio</h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Browse through our collection of stunning photography work
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${activeFilter === filter.id
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white text-dark hover:bg-gray-100 shadow'
                }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={`Portfolio ${item.id}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full mb-4">
                    <ZoomIn className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold capitalize">{item.category} Photography</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-primary">
            View Full Gallery
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;