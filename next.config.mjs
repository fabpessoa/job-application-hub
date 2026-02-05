/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // For GitHub Pages deployment
  basePath: process.env.NODE_ENV === 'production' ? '/job-application-hub' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/job-application-hub/' : '',
};

export default nextConfig;
