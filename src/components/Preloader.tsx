import { useEffect, useState } from 'react';

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Show preloader for 3 seconds on every page load/navigation
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Reset preloader on route changes
  useEffect(() => {
    const handleRouteChange = () => {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 2000);
    };

    // Listen for navigation changes
    window.addEventListener('popstate', handleRouteChange);
    
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="text-center space-y-8">
        {/* Spinning Tire Animation */}
        <div className="relative">
          <div className="w-28 h-28 mx-auto animate-spin">
            {/* Outer tire ring */}
            <div className="w-full h-full border-8 border-gray-300 border-t-orange-500 border-r-red-500 rounded-full"></div>
            
            {/* Inner rim */}
            <div className="absolute inset-4 border-4 border-gray-400 rounded-full">
              {/* Spoke pattern */}
              <div className="absolute inset-2 flex items-center justify-center">
                <div className="w-full h-0.5 bg-gray-500 absolute"></div>
                <div className="w-full h-0.5 bg-gray-500 absolute rotate-45"></div>
                <div className="w-full h-0.5 bg-gray-500 absolute rotate-90"></div>
                <div className="w-full h-0.5 bg-gray-500 absolute -rotate-45"></div>
              </div>
              
              {/* Center hub */}
              <div className="absolute inset-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-gray-600 rounded-full"></div>
            </div>
          </div>
          
          {/* Tire tread marks */}
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
            <div className="w-2 h-1 bg-gray-600 rounded animate-pulse"></div>
            <div className="w-2 h-1 bg-gray-600 rounded animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-1 bg-gray-600 rounded animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-white">Malabar Tyres</h2>
          <p className="text-gray-300 text-lg">Loading Premium Tire Solutions...</p>
          
          {/* Progress Bar */}
          <div className="w-80 h-2 bg-gray-700 rounded-full mx-auto overflow-hidden">
            <div className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full animate-pulse w-full"></div>
          </div>
          
          {/* Loading Dots */}
          <div className="flex justify-center space-x-2 mt-6">
            <div className="w-3 h-3 bg-orange-500 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-3 h-3 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>

        {/* Floating tire particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-6 h-6 bg-gray-400 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-gray-500 rounded-full opacity-30 animate-bounce" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/4 left-1/3 w-8 h-8 bg-gray-400 rounded-full opacity-15 animate-bounce" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-gray-600 rounded-full opacity-25 animate-bounce" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute top-1/2 left-1/6 w-5 h-5 bg-orange-400 rounded-full opacity-30 animate-bounce" style={{ animationDelay: '0.8s' }}></div>
          <div className="absolute bottom-1/2 right-1/6 w-4 h-4 bg-red-400 rounded-full opacity-25 animate-bounce" style={{ animationDelay: '1.2s' }}></div>
        </div>

        {/* Brand tagline */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <p className="text-gray-400 text-sm">Premium Quality • Expert Service • Fast Delivery</p>
        </div>
      </div>
    </div>
  );
};

export default Preloader;