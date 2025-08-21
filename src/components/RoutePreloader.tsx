import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const RoutePreloader = () => {
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Show preloader on route change
    setIsLoading(true);
    
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95 backdrop-blur-sm">
      <div className="text-center space-y-6">
        {/* Compact Spinning Tire Animation */}
        <div className="relative">
          <div className="w-20 h-20 mx-auto animate-spin">
            {/* Outer tire ring */}
            <div className="w-full h-full border-6 border-gray-300 border-t-orange-500 border-r-red-500 rounded-full"></div>
            
            {/* Inner rim */}
            <div className="absolute inset-3 border-2 border-gray-400 rounded-full">
              {/* Spoke pattern */}
              <div className="absolute inset-1 flex items-center justify-center">
                <div className="w-full h-0.5 bg-gray-500 absolute"></div>
                <div className="w-full h-0.5 bg-gray-500 absolute rotate-45"></div>
                <div className="w-full h-0.5 bg-gray-500 absolute rotate-90"></div>
                <div className="w-full h-0.5 bg-gray-500 absolute -rotate-45"></div>
              </div>
              
              {/* Center hub */}
              <div className="absolute inset-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-gray-600 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="space-y-3">
          <p className="text-white text-lg font-medium">Loading...</p>
          
          {/* Progress Bar */}
          <div className="w-48 h-1 bg-gray-700 rounded-full mx-auto overflow-hidden">
            <div className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full animate-pulse w-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoutePreloader;