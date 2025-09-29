import React from 'react';
import { splashVideo } from '../assets/video';

interface SplashScreenProps {
  onFinished: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinished }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
      <video
        src={splashVideo}
        autoPlay
        muted
        playsInline
        onEnded={onFinished}
        onError={onFinished} // Fallback in case the video fails to load
        className="w-auto h-auto max-w-full max-h-full"
      />
    </div>
  );
};

export default SplashScreen;
