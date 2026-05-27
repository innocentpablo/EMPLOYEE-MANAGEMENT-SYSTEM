import React from "react";

const LoadingOverlay = ({ message = "Processing Transaction..." }) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm transition-all duration-300">
      <div className="relative flex items-center justify-center">
        {/* Outer Pulsing Glow */}
        <div className="absolute w-16 h-16 bg-orange-500/20 rounded-full blur-xl animate-pulse"></div>
        
        {/* Spinning Track */}
        <div className="w-12 h-12 border-4 border-orange-200 rounded-full"></div>
        
        {/* Active Animated Spinner segment */}
        <div className="absolute w-12 h-12 border-4 border-t-orange-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
        
        {/* Inner pulsing dot */}
        <div className="absolute w-2 h-2 bg-orange-500 rounded-full animate-ping"></div>
      </div>
      
      <p className="mt-4 text-xs font-bold tracking-widest text-orange-600 uppercase animate-pulse">
        {message}
      </p>
      
      {/* Loading dots animation */}
      <div className="flex gap-1 mt-2">
        <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: "0s" }}></div>
        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
        <div className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
      </div>
    </div>
  );
};

export default LoadingOverlay;