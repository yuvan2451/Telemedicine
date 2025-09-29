import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

// A sample stock video to simulate the patient's feed.
const patientStockVideo = "https://assets.mixkit.co/videos/preview/mixkit-woman-in-a-video-call-while-working-from-home-4322-large.mp4";

interface VideoCallPageProps {
  patientName: string;
  onEndCall: () => void;
}

const VideoCallPage: React.FC<VideoCallPageProps> = ({ patientName, onEndCall }) => {
  const { t } = useLanguage();
  const [isMuted, setIsMuted] = useState(false);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const localVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let stream: MediaStream;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setLocalStream(stream);
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing media devices.", err);
        setError("Camera and microphone access denied. Please enable permissions in your browser settings.");
      }
    };

    startCamera();

    // This cleanup function will be called when the component is unmounted.
    return () => {
      // Check if stream was successfully initialized before trying to stop tracks.
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []); // Run only once on mount

  const toggleMute = () => {
    if (localStream) {
      localStream.getAudioTracks().forEach(track => {
        track.enabled = !track.enabled;
      });
      setIsMuted(prev => !prev);
    }
  };
  
  const handleEndCall = () => {
    if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
    }
    onEndCall();
  };

  return (
    <div className="w-full max-w-md mx-auto h-screen bg-black text-white flex flex-col relative animate-fade-in">
      {/* Patient's Video (Remote) */}
      <video
        src={patientStockVideo}
        autoPlay
        loop
        muted // Muted to prevent echo in demo
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />
      <div className="absolute top-0 left-0 w-full h-full bg-black/30 z-10"></div>

      {/* Local Video Preview */}
      <div className="absolute top-4 right-4 z-20 w-1/4 max-w-[120px] rounded-lg overflow-hidden shadow-lg border-2 border-white/50">
        {error ? (
          <div className="w-full aspect-[3/4] bg-slate-800 flex items-center justify-center text-center text-xs p-2">
            <p>{error}</p>
          </div>
        ) : (
          <video
            ref={localVideoRef}
            autoPlay
            muted
            playsInline
            className="w-full h-full object-cover transform -scale-x-100" // Flip horizontally for mirror effect
          />
        )}
      </div>

      <div className="relative z-20 flex flex-col justify-between h-full p-6">
        {/* Header Info */}
        <div className="text-left">
          <h1 className="text-2xl font-bold">{t('videoCall')}</h1>
          <p className="text-lg opacity-80">{patientName}</p>
        </div>

        {/* Call Controls */}
        <div className="flex justify-center items-center space-x-6">
          <button
            onClick={toggleMute}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${isMuted ? 'bg-white text-black' : 'bg-white/20 backdrop-blur-sm'}`}
            aria-label={isMuted ? t('unmute') : t('mute')}
          >
            {isMuted ? (
                <Icon path="M12 12c0-1.66 1.34-3 3-3v-1.17c0-.89-1.08-1.34-1.71-.71L8.29 12l5 5c.63.63 1.71.18 1.71-.71V15c-1.66 0-3-1.34-3-3zM3 12c0 1.66 1.34 3 3 3v2c-2.76 0-5-2.24-5-5s2.24-5 5-5V3c-2.76 0-5 2.24-5 5z" />
            ) : (
                <Icon path="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z" />
            )}
          </button>
          
          <button
            onClick={handleEndCall}
            className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
            aria-label={t('endCall')}
          >
            <Icon path="M23.64 7c-.45-.34-4.93-4-11.64-4C5.32 3 .85 6.66.4 7c-.43.33-.5.96-.2 1.35l2.1 2.67c.2.26.58.34.88.18l3.3-1.65c.24-.12.4-.38.4-.66V7.05c2.33-.74 5.09-1.14 8.12-1.14 3.03 0 5.79.4 8.12 1.14v1.8c0 .28.16.54.4.66l3.3 1.65c.3.16.68.08.88-.18l2.1-2.67c.31-.39.23-1.02-.2-1.35z" className="w-10 h-10" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoCallPage;
