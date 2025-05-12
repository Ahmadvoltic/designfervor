// components/CombinedVideoPlayer.jsx
import React, { useState, useEffect, useRef } from 'react';
import Hls from 'hls.js';

/**
 * A video player that can handle both direct MP4 videos and HLS streams.
 * It automatically detects the video type based on the extension.
 */
const VideoPlayer = ({ src, poster,additionalStyling }) => {
  const videoRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [videoType, setVideoType] = useState(null);
  const hlsRef = useRef(null);

  // Determine video type based on file extension
  useEffect(() => {
    if (!src) return;
    
    const isHLS = src.endsWith('.m3u8');
    const isMP4 = src.toLowerCase().endsWith('.mp4');
    
    console.log(`Video source: ${src}, type: ${isHLS ? 'HLS' : isMP4 ? 'MP4' : 'Unknown'}`);
    
    if (isHLS) {
      setVideoType('hls');
    } else if (isMP4) {
      setVideoType('mp4');
    } else {
      setVideoType('unknown');
    }
  }, [src]);

  // Handle video loading based on type
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoType || !src) return;

    // Clean up previous instance if it exists
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    setIsLoading(true);
    setError(null);

    // Handler for playback errors
    const handleVideoError = () => {
      console.error('Video playback error:', video.error);
      setError(`Video playback error: ${video.error?.message || 'Unknown error'}`);
      setIsLoading(false);
    };

    // Direct video playback (MP4)
    if (videoType === 'mp4' || videoType === 'unknown') {
      console.log('Using direct video playback for:', src);
      
      video.src = src;
      video.addEventListener('loadeddata', () => {
        console.log('Video loaded:', src);
        setIsLoading(false);
      });
      
      video.addEventListener('error', handleVideoError);
      
      return () => {
        video.removeEventListener('loadeddata', null);
        video.removeEventListener('error', handleVideoError);
      };
    }
    
    // HLS video playback
    if (videoType === 'hls') {
      console.log('Using HLS playback for:', src);
      
      if (Hls.isSupported()) {
        console.log('HLS.js is supported, initializing');
        
        const hls = new Hls({
          debug: true,
          maxBufferLength: 30,
          maxMaxBufferLength: 60,
          startLevel: -1,
          autoStartLoad: true,
          progressive: true,
        });
        
        hlsRef.current = hls;
        hls.attachMedia(video);
        
        hls.on(Hls.Events.MEDIA_ATTACHED, () => {
          console.log('HLS: Media attached, loading source:', src);
          hls.loadSource(src);
        });
        
        hls.on(Hls.Events.MANIFEST_PARSED, (event, data) => {
          console.log('HLS: Manifest parsed, levels:', data.levels.length);
          setIsLoading(false);
        });
        
        hls.on(Hls.Events.ERROR, (event, data) => {
          console.error('HLS error:', data.type, data.details);
          
          if (data.fatal) {
            switch (data.type) {
              case Hls.ErrorTypes.NETWORK_ERROR:
                console.error('Network error:', data.details);
                
                // If this is a manifestParsingError for an MP4 file, try direct playback
                if (data.details === 'manifestParsingError' && 
                    src.toLowerCase().endsWith('.mp4')) {
                  console.log('Detected MP4 being treated as HLS, switching to direct playback');
                  hls.destroy();
                  hlsRef.current = null;
                  setVideoType('mp4');
                  return;
                }
                
                setError(`Network error: ${data.details}`);
                hls.startLoad();
                break;
                
              case Hls.ErrorTypes.MEDIA_ERROR:
                console.error('Media error:', data.details);
                setError(`Media error: ${data.details}`);
                hls.recoverMediaError();
                break;
                
              default:
                console.error('Unrecoverable error:', data.details);
                setError(`Unrecoverable error: ${data.details}`);
                hls.destroy();
                hlsRef.current = null;
                break;
            }
            
            if (data.type !== Hls.ErrorTypes.NETWORK_ERROR || 
                data.details !== 'manifestParsingError') {
              setIsLoading(false);
            }
          }
        });
        
        return () => {
          if (hls) {
            hls.destroy();
            hlsRef.current = null;
          }
        };
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        // Native HLS support (Safari)
        console.log('Using native HLS support');
        video.src = src;
        
        video.addEventListener('loadedmetadata', () => {
          console.log('Video metadata loaded for HLS');
          setIsLoading(false);
        });
        
        video.addEventListener('error', handleVideoError);
        
        return () => {
          video.removeEventListener('loadedmetadata', null);
          video.removeEventListener('error', handleVideoError);
        };
      } else {
        console.error('HLS is not supported in this browser');
        setError('HLS is not supported in this browser');
        setIsLoading(false);
      }
    }
  }, [src, videoType]);

  return (
    <div className="video-player-container">
      {isLoading && (
        <div className="loading-overlay flex justify-center items-center h-full w-full">
          
<div class="loader">
        
        <svg xmlns="http://www.w3.org/2000/svg" width="193" height="369" x="0" y="0" version="1.1" viewBox="0 0 18.528 35.424">
        <path fill="#CCFF00" d="M3.358 35.05c.435-.175.646-.408.861-.95.374-.94.698-1.52 1.145-2.05.78-.92 1.757-1.638 2.666-1.957.603-.212.9-.204 1.505.041.843.343 1.597.25 2.062-.254.95-1.029 3.95-6.873 5.841-11.376.869-2.07.831-1.882.797-3.962-.034-2.106-.024-2.064-.927-3.887-1.639-3.31-4.426-6.582-7.147-8.392C8.71 1.298 6.715.504 5.296.328c-.718-.09-2.465-.001-3.183.16C.943.752.279 1.268.279 1.917c0 .119.437 1.136.97 2.26.533 1.126 1.044 2.291 1.135 2.591.334 1.106.776 3.567.945 5.27.065.652.357 1.286.751 1.633.419.367 1.351.786 1.964.883.286.044.534.096.553.115.018.018-.129.128-.327.244-.761.446-1.432 1.439-1.74 2.574-.216.802-.194 2.914.045 4.121.24 1.212.575 2.318 1.031 3.403.46 1.092.535 1.458.439 2.135-.223 1.575-1.958 4.03-3.489 4.937-.693.41-.885.587-1.066.98-.173.375-.185.535-.069.953.223.802 1.206 1.326 1.937 1.033z"></path>
        </svg>

        
        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="150" x="0" y="0" version="1.1" viewBox="0 0 2.4 14.4">
        <path fill="#CCFF00" d="M2.2 13c0 .641-.447 1.16-1 1.16-.553 0-1-.519-1-1.16V1.4C.2.759.647.24 1.2.24c.553 0 1 .519 1 1.16z"></path>
        </svg>

        
        <svg xmlns="http://www.w3.org/2000/svg" width="193" height="369" x="0" y="0" version="1.1" viewBox="0 0 18.528 35.424">
        <path fill="#CCFF00" d="M15.105 35.155c-.42-.196-.627-.482-.902-1.253-.544-1.517-2.145-3.126-3.636-3.652-.69-.243-.887-.242-1.486.01-.617.26-1.342.278-1.798.045-.555-.283-1.76-2.262-3.476-5.708C2.628 22.232.984 18.575.455 17.144c-.236-.637-.237-.655-.237-2.485 0-2.164.01-2.209.9-4.013 1.011-2.049 2.53-4.189 4.185-5.9C7.679 2.293 9.783.995 12.49.313c.782-.197 1.554-.236 2.695-.137 1.619.14 2.38.38 2.882.909.21.22.246.321.243.684-.002.373-.122.67-.959 2.395-1.277 2.63-1.59 3.806-2.035 7.63-.111.951-.316 1.426-.809 1.87-.52.47-1.306.807-2.165.928l-.391.054.35.224c.897.574 1.58 1.674 1.834 2.956.193.969.12 2.791-.164 4.15-.222 1.061-.696 2.518-1.12 3.443-.336.735-.411 1.584-.203 2.3.505 1.738 2.056 3.692 3.736 4.705.693.417.938.83.874 1.476-.104 1.071-1.193 1.706-2.153 1.256z"></path>
        </svg>
    </div>
        </div>
      )}
      
      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={() => {
            // Try to reload with current type
            setIsLoading(true);
            setError(null);
            
            if (videoType === 'hls' && hlsRef.current) {
              hlsRef.current.destroy();
              hlsRef.current = null;
            }
            
            // Force reapplication of useEffect by toggling type
            setVideoType(null);
            setTimeout(() => {
              const isHLS = src.endsWith('.m3u8');
              const isMP4 = src.toLowerCase().endsWith('.mp4');
              
              if (isHLS) {
                setVideoType('hls');
              } else if (isMP4) {
                setVideoType('mp4');
              } else {
                setVideoType('unknown');
              }
            }, 100);
          }}>
            Retry
          </button>
        </div>
      )}
      
      <video 
        ref={videoRef}
        // controls
        playsInline
        preload="auto"
        poster={poster}
        autoPlay
        loop
        muted
        className={`${additionalStyling}`}
        // style={{ 
        //   maxWidth: '100%', 
        //   height: 'auto',
        //   display: error ? 'none' : 'block'
        // }}
      />
      
   
    </div>
  );
};

export default VideoPlayer;


// 'use client'
// import React, { useEffect, useRef } from 'react';
// import Hls from 'hls.js';

// const VideoPlayer = ({ src }) => {
//   const videoRef = useRef(null);

//   useEffect(() => {
//     const video = videoRef.current;
//     if (!video) return;

//     // Function to load video using HLS
//     const loadVideo = () => {
//       if (Hls.isSupported()) {
//         const hls = new Hls({
//           maxBufferLength: 30,         // Buffer length in seconds
//           maxMaxBufferLength: 60,      // Maximum buffer length
//           startLevel: -1,              // Auto-select initial quality
//           autoStartLoad: true,         // Auto start loading
//           lowLatencyMode: true,        // Enable low latency mode
//           progressive: true,           // Enable progressive loading
//           maxLoadingDelay: 4,          // Maximum loading delay
//           manifestLoadingTimeOut: 10000, // Manifest loading timeout
//           fragLoadingTimeOut: 20000,   // Fragment loading timeout
//           levelLoadingTimeOut: 10000,  // Level loading timeout
//         });

//         hls.attachMedia(video);
//         hls.on(Hls.Events.MEDIA_ATTACHED, () => {
//           hls.loadSource(src);
//           hls.on(Hls.Events.MANIFEST_PARSED, () => {
//             console.log('Video manifest loaded and parsed');
//             video.play().catch(err => {
//               console.warn('Auto-play was prevented:', err);
//             });
//           });
//         });

//         // Error handling
//         hls.on(Hls.Events.ERROR, (event, data) => {
//           if (data.fatal) {
//             switch (data.type) {
//               case Hls.ErrorTypes.NETWORK_ERROR:
//                 console.error('Network error, trying to recover...', data);
//                 hls.startLoad();
//                 break;
//               case Hls.ErrorTypes.MEDIA_ERROR:
//                 console.error('Media error, trying to recover...', data);
//                 hls.recoverMediaError();
//                 break;
//               default:
//                 console.error('Unrecoverable error:', data);
//                 hls.destroy();
//                 break;
//             }
//           }
//         });

//         // Clean up on component unmount
//         return () => {
//           if (hls) {
//             hls.destroy();
//           }
//         };
//       } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
//         // For browsers like Safari that have native HLS support
//         video.src = src;
//         video.addEventListener('loadedmetadata', () => {
//           video.play().catch(err => {
//             console.warn('Auto-play was prevented:', err);
//           });
//         });
//       } else {
//         console.error('HLS is not supported in this browser.');
//       }
//     };

//     loadVideo();
//   }, [src]);

//   return (
//     <video 
//       ref={videoRef}
//       controls
//       playsInline
//       preload="auto"
//       style={{ maxWidth: '100%', height: 'auto' }}
//     />
//   );
// };

// export default VideoPlayer;