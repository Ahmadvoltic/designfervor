/** @type {import('next').NextConfig} */
const nextConfig = {



    reactStrictMode: true,
  async headers() {
    return [
      {
        source: '/videos/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600', // Cache for 1 hour
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: '*', // Allow cross-origin requests
          },
          {
            key: 'Content-Type',
            value: 'application/vnd.apple.mpegurl', // Correct MIME type for .m3u8 files
          },
        ],
      },
      {
        source: '/videos/:path*.ts',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400', // Cache TS segments for 24 hours
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
          {
            key: 'Content-Type',
            value: 'video/mp2t', // Correct MIME type for .ts files
          },
        ],
      },
    ];
  },



};

export default nextConfig;
