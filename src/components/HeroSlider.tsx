import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  const slides = [
    {
      id: 1,
      title: "Premium Tire Collection",
      subtitle: "Experience Superior Performance",
      description: "Discover our extensive range of high-quality tires for all vehicle types. From passenger cars to heavy-duty trucks, we have the perfect tire for every journey.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=700&fit=crop&fm=jpg&q=80",
      features: ["Premium Quality", "All Vehicle Types", "Expert Installation"]
    },
    {
      id: 2,
      title: "Best Tire Deals in Kerala",
      subtitle: "Unbeatable Prices & Quality",
      description: "Get the best value for your money with our competitive prices and premium tire brands. Professional installation and 2-year warranty included on all purchases.",
      image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1200&h=700&fit=crop&fm=jpg&q=80",
      features: ["Best Prices", "Premium Brands", "2 Year Warranty"]
    },
    {
      id: 3,
      title: "Expert Tire Services",
      subtitle: "Professional Installation & Support",
      description: "Our certified technicians provide expert tire installation, wheel balancing, and comprehensive maintenance services. Your safety and performance are our top priorities.",
      image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&h=700&fit=crop&fm=jpg&q=80",
      features: ["Certified Technicians", "Professional Service", "Safety First"]
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const toggleAutoplay = () => {
    setIsAutoplay(!isAutoplay);
  };

  // Auto-advance slides
  useEffect(() => {
    if (!isAutoplay) return;
    
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [isAutoplay]);

  return (
    <div className="relative w-full h-[500px] md:h-[650px] lg:h-[700px] overflow-hidden bg-gray-900">
      {/* Slides */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            {/* Background Image with Parallax Effect */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transform transition-transform duration-1000"
              style={{ 
                backgroundImage: `url(${slide.image})`,
                transform: index === currentSlide ? 'scale(1.02)' : 'scale(1)'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 container-fluid h-full flex items-center">
              <div className="max-w-3xl text-white">
                <div className="space-y-6 animate-slide-up">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 mb-3">
                      <div className="h-1 w-12 bg-white"></div>
                      <span className="text-sm font-medium text-gray-200 tracking-widest uppercase">
                        {slide.subtitle}
                      </span>
                    </div>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
                      {slide.title}
                    </h1>
                  </div>
                  
                  <p className="text-lg md:text-xl mb-6 text-gray-200 max-w-2xl leading-relaxed">
                    {slide.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-4 mb-8">
                    {slide.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                        <span className="text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                                    <div className="flex flex-col sm:flex-row gap-4">
                    <Button size="lg" asChild className="bg-white text-black hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 rounded-full px-8 py-3 shadow-lg">
                      <Link to="/shop">
                        Shop
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </button>

      {/* Bottom Controls */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-6">
        {/* Slide Indicators */}
        <div className="flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 ${
                index === currentSlide 
                  ? 'w-8 h-3 bg-white rounded-full' 
                  : 'w-3 h-3 bg-white/50 rounded-full hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Autoplay Toggle */}
        <button
          onClick={toggleAutoplay}
          className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors backdrop-blur-sm"
          aria-label={isAutoplay ? 'Pause slideshow' : 'Play slideshow'}
        >
          {isAutoplay ? <Pause className="w-4 h-4" /> : <Play className="w-4 w-4" />}
        </button>
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-6 right-6 z-20 text-white text-sm bg-black/30 px-4 py-2 rounded-full backdrop-blur-sm">
        <span className="font-medium">{currentSlide + 1}</span>
        <span className="text-white/60"> / </span>
        <span className="text-white/80">{slides.length}</span>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-20">
        <div 
          className="h-full bg-white transition-all duration-300"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>
    </div>
  );
};

export default HeroSlider;