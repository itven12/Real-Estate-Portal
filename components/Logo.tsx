import React from 'react';
import homeHubLogo from '../images/home_hub_logo.jpg';

const Logo: React.FC<{ className?: string }> = ({ className = "h-8 w-8" }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
        {/* <svg viewBox="0 0 100 100" className="h-full w-full text-blue-600 fill-current" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 10 L10 50 L20 50 L20 90 L80 90 L80 50 L90 50 Z" stroke="none" />
            <path d="M35 90 L35 60 L65 60 L65 90" fill="white" />
            <circle cx="50" cy="35" r="10" fill="white" fillOpacity="0.5" />
        </svg> */}
        <img src={homeHubLogo} alt="HomeHub Logo" className="h-full w-auto rounded-md shadow-sm" />
        <span className="font-bold text-xl tracking-tight text-blue-900">
            Home<span className="text-blue-600">Hub</span>
        </span>
    </div>
  );
};

export default Logo;