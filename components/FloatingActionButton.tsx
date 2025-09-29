import React from 'react';

interface FloatingActionButtonProps {
  isVisible: boolean;
}

const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({ isVisible }) => {
  return (
    <button
      aria-label="SOS Button"
      className={`fixed bottom-24 right-6 z-20 w-20 h-20 bg-red-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-300 ease-in-out active:scale-95 animate-pulse-subtle ${
        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-24 scale-90 pointer-events-none'
      }`}
      tabIndex={isVisible ? 0 : -1}
    >
      <span className="text-2xl font-bold tracking-wider">SOS</span>
    </button>
  );
};

export default FloatingActionButton;
