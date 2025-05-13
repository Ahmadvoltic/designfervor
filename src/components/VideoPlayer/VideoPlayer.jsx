// components/CombinedVideoPlayer.jsx
import React, { useState, useEffect, useRef } from 'react';
import Hls from 'hls.js';
import ButterflyLoader from '../ButterflyLoader';

/**
 * A video player that can handle both direct MP4 videos and HLS streams.
 * It automatically detects the video type based on the extension.
 */
const VideoPlayer = ({ src, poster, additionalStyling, props }) => {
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
    <div className="video-player-container h-full w-full relative">
      {isLoading && (
        <div className="loading-overlay absolute inset-0 flex justify-center items-center w-full h-full bg-black bg-opacity-50 z-10">
          <ButterflyLoader/>
        </div>
      )}
      
      {error && (
        <div className="error-message absolute inset-0 flex flex-col justify-center items-center w-full h-full bg-black bg-opacity-50 z-10 text-white">
          <p>{error}</p>
          <button 
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={() => {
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
        {...props}
      />
    </div>
  );
};

export default VideoPlayer;

// // components/CombinedVideoPlayer.jsx
// import React, { useState, useEffect, useRef } from 'react';
// import Hls from 'hls.js';
// import ButterflyLoader from '../ButterflyLoader';

// /**
//  * A video player that can handle both direct MP4 videos and HLS streams.
//  * It automatically detects the video type based on the extension.
//  */
// const VideoPlayer = ({ src, poster,additionalStyling , props}) => {
//   const videoRef = useRef(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [videoType, setVideoType] = useState(null);
//   const hlsRef = useRef(null);

//   // Determine video type based on file extension
//   useEffect(() => {
//     if (!src) return;
    
//     const isHLS = src.endsWith('.m3u8');
//     const isMP4 = src.toLowerCase().endsWith('.mp4');
    
//     console.log(`Video source: ${src}, type: ${isHLS ? 'HLS' : isMP4 ? 'MP4' : 'Unknown'}`);
    
//     if (isHLS) {
//       setVideoType('hls');
//     } else if (isMP4) {
//       setVideoType('mp4');
//     } else {
//       setVideoType('unknown');
//     }
//   }, [src]);

//   // Handle video loading based on type
//   useEffect(() => {
//     const video = videoRef.current;
//     if (!video || !videoType || !src) return;

//     // Clean up previous instance if it exists
//     if (hlsRef.current) {
//       hlsRef.current.destroy();
//       hlsRef.current = null;
//     }

//     setIsLoading(true);
//     setError(null);

//     // Handler for playback errors
//     const handleVideoError = () => {
//       console.error('Video playback error:', video.error);
//       setError(`Video playback error: ${video.error?.message || 'Unknown error'}`);
//       setIsLoading(false);
//     };

//     // Direct video playback (MP4)
//     if (videoType === 'mp4' || videoType === 'unknown') {
//       console.log('Using direct video playback for:', src);
      
//       video.src = src;
//       video.addEventListener('loadeddata', () => {
//         console.log('Video loaded:', src);
//         setIsLoading(false);
//       });
      
//       video.addEventListener('error', handleVideoError);
      
//       return () => {
//         video.removeEventListener('loadeddata', null);
//         video.removeEventListener('error', handleVideoError);
//       };
//     }
    
//     // HLS video playback
//     if (videoType === 'hls') {
//       console.log('Using HLS playback for:', src);
      
//       if (Hls.isSupported()) {
//         console.log('HLS.js is supported, initializing');
        
//         const hls = new Hls({
//           debug: true,
//           maxBufferLength: 30,
//           maxMaxBufferLength: 60,
//           startLevel: -1,
//           autoStartLoad: true,
//           progressive: true,
//         });
        
//         hlsRef.current = hls;
//         hls.attachMedia(video);
        
//         hls.on(Hls.Events.MEDIA_ATTACHED, () => {
//           console.log('HLS: Media attached, loading source:', src);
//           hls.loadSource(src);
//         });
        
//         hls.on(Hls.Events.MANIFEST_PARSED, (event, data) => {
//           console.log('HLS: Manifest parsed, levels:', data.levels.length);
//           setIsLoading(false);
//         });
        
//         hls.on(Hls.Events.ERROR, (event, data) => {
//           console.error('HLS error:', data.type, data.details);
          
//           if (data.fatal) {
//             switch (data.type) {
//               case Hls.ErrorTypes.NETWORK_ERROR:
//                 console.error('Network error:', data.details);
                
//                 // If this is a manifestParsingError for an MP4 file, try direct playback
//                 if (data.details === 'manifestParsingError' && 
//                     src.toLowerCase().endsWith('.mp4')) {
//                   console.log('Detected MP4 being treated as HLS, switching to direct playback');
//                   hls.destroy();
//                   hlsRef.current = null;
//                   setVideoType('mp4');
//                   return;
//                 }
                
//                 setError(`Network error: ${data.details}`);
//                 hls.startLoad();
//                 break;
                
//               case Hls.ErrorTypes.MEDIA_ERROR:
//                 console.error('Media error:', data.details);
//                 setError(`Media error: ${data.details}`);
//                 hls.recoverMediaError();
//                 break;
                
//               default:
//                 console.error('Unrecoverable error:', data.details);
//                 setError(`Unrecoverable error: ${data.details}`);
//                 hls.destroy();
//                 hlsRef.current = null;
//                 break;
//             }
            
//             if (data.type !== Hls.ErrorTypes.NETWORK_ERROR || 
//                 data.details !== 'manifestParsingError') {
//               setIsLoading(false);
//             }
//           }
//         });
        
//         return () => {
//           if (hls) {
//             hls.destroy();
//             hlsRef.current = null;
//           }
//         };
//       } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
//         // Native HLS support (Safari)
//         console.log('Using native HLS support');
//         video.src = src;
        
//         video.addEventListener('loadedmetadata', () => {
//           console.log('Video metadata loaded for HLS');
//           setIsLoading(false);
//         });
        
//         video.addEventListener('error', handleVideoError);
        
//         return () => {
//           video.removeEventListener('loadedmetadata', null);
//           video.removeEventListener('error', handleVideoError);
//         };
//       } else {
//         console.error('HLS is not supported in this browser');
//         setError('HLS is not supported in this browser');
//         setIsLoading(false);
//       }
//     }
//   }, [src, videoType]);

//   return (
//     <div className="video-player-container h-full w-full">
//       {isLoading && (
//         <div className="loading-overlay flex justify-center items-center  w-full">

//           <ButterflyLoader/>
          

//         </div>
//       )}
      
//       {error && (
//         <div className="error-message">
//           <p>{error}</p>
//           <button onClick={() => {
//             // Try to reload with current type
//             setIsLoading(true);
//             setError(null);
            
//             if (videoType === 'hls' && hlsRef.current) {
//               hlsRef.current.destroy();
//               hlsRef.current = null;
//             }
            
//             // Force reapplication of useEffect by toggling type
//             setVideoType(null);
//             setTimeout(() => {
//               const isHLS = src.endsWith('.m3u8');
//               const isMP4 = src.toLowerCase().endsWith('.mp4');
              
//               if (isHLS) {
//                 setVideoType('hls');
//               } else if (isMP4) {
//                 setVideoType('mp4');
//               } else {
//                 setVideoType('unknown');
//               }
//             }, 100);
//           }}>
//             Retry
//           </button>
//         </div>
//       )}
      
//       <video 
//         ref={videoRef}
//         // controls
//         playsInline
//         preload="auto"
//         poster={poster}
//         autoPlay
//         loop
//         muted
//         className={`${additionalStyling}`}
//         props
//         // style={{ 
//         //   maxWidth: '100%', 
//         //   height: 'auto',
//         //   display: error ? 'none' : 'block'
//         // }}
//       />
      
   
//     </div>
//   );
// };

// export default VideoPlayer;


// // 'use client'
// // import React, { useEffect, useRef } from 'react';
// // import Hls from 'hls.js';

// // const VideoPlayer = ({ src }) => {
// //   const videoRef = useRef(null);

// //   useEffect(() => {
// //     const video = videoRef.current;
// //     if (!video) return;

// //     // Function to load video using HLS
// //     const loadVideo = () => {
// //       if (Hls.isSupported()) {
// //         const hls = new Hls({
// //           maxBufferLength: 30,         // Buffer length in seconds
// //           maxMaxBufferLength: 60,      // Maximum buffer length
// //           startLevel: -1,              // Auto-select initial quality
// //           autoStartLoad: true,         // Auto start loading
// //           lowLatencyMode: true,        // Enable low latency mode
// //           progressive: true,           // Enable progressive loading
// //           maxLoadingDelay: 4,          // Maximum loading delay
// //           manifestLoadingTimeOut: 10000, // Manifest loading timeout
// //           fragLoadingTimeOut: 20000,   // Fragment loading timeout
// //           levelLoadingTimeOut: 10000,  // Level loading timeout
// //         });

// //         hls.attachMedia(video);
// //         hls.on(Hls.Events.MEDIA_ATTACHED, () => {
// //           hls.loadSource(src);
// //           hls.on(Hls.Events.MANIFEST_PARSED, () => {
// //             console.log('Video manifest loaded and parsed');
// //             video.play().catch(err => {
// //               console.warn('Auto-play was prevented:', err);
// //             });
// //           });
// //         });

// //         // Error handling
// //         hls.on(Hls.Events.ERROR, (event, data) => {
// //           if (data.fatal) {
// //             switch (data.type) {
// //               case Hls.ErrorTypes.NETWORK_ERROR:
// //                 console.error('Network error, trying to recover...', data);
// //                 hls.startLoad();
// //                 break;
// //               case Hls.ErrorTypes.MEDIA_ERROR:
// //                 console.error('Media error, trying to recover...', data);
// //                 hls.recoverMediaError();
// //                 break;
// //               default:
// //                 console.error('Unrecoverable error:', data);
// //                 hls.destroy();
// //                 break;
// //             }
// //           }
// //         });

// //         // Clean up on component unmount
// //         return () => {
// //           if (hls) {
// //             hls.destroy();
// //           }
// //         };
// //       } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
// //         // For browsers like Safari that have native HLS support
// //         video.src = src;
// //         video.addEventListener('loadedmetadata', () => {
// //           video.play().catch(err => {
// //             console.warn('Auto-play was prevented:', err);
// //           });
// //         });
// //       } else {
// //         console.error('HLS is not supported in this browser.');
// //       }
// //     };

// //     loadVideo();
// //   }, [src]);

// //   return (
// //     <video 
// //       ref={videoRef}
// //       controls
// //       playsInline
// //       preload="auto"
// //       style={{ maxWidth: '100%', height: 'auto' }}
// //     />
// //   );
// // };

// // export default VideoPlayer;