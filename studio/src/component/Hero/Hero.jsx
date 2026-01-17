import React, { useEffect, useRef, useState } from 'react';
import studio from "../../assets/intro.mp4"

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);

    // Try to play video on component mount
    const playVideo = async () => {
      if (videoRef.current) {
        try {
          videoRef.current.muted = true;
          await videoRef.current.play();
        } catch (err) {
          console.log('Autoplay prevented:', err);
        }
      }
    };

    playVideo();
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className={`w-full h-full object-cover transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'
            }`}
        >
          <source
            src={studio}
            type="video/mp4"
          />
          {/* Fallback image if video doesn't load */}
          <img
            src="/fallback-image.jpg"
            alt="Sukhkarta Photography Studio"
            className="w-full h-full object-cover"
          />
          Your browser does not support the video tag.
        </video>

        {/* Overlay gradient for better video visibility */}
        <div className="absolute inset-0 
                        bg-gradient-to-b from-black/40 via-black/30 to-black/40
                        md:bg-gradient-to-r md:from-black/40 md:via-black/20 md:to-black/40"></div>
      </div>

      {/* Loading Indicator */}
      {!isVisible && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-white/20 border-t-yellow-400 rounded-full animate-spin"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-sm">
              Loading...
            </div>
          </div>
        </div>
      )}

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        
        @keyframes pulseSlow {
          0%, 100% {
            opacity: 0.6;
          }
          50% {
            opacity: 1;
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 1s ease-out;
        }
        
        .animate-slide-up {
          animation: slideUp 0.8s ease-out;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulseSlow 3s ease-in-out infinite;
        }
        
        /* Video specific styles */
        video {
          filter: brightness(1.1) contrast(1.05);
        }
        
        @media (max-width: 768px) {
          video {
            object-position: center;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;