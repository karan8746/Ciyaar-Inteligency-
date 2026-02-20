/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // Static export for GitHub Pages
  images: { 
    unoptimized: true  // Disable Image Optimization API for static export
  },
  basePath: process.env.NODE_ENV === 'production' ? '/Ciyaar-Inteligency-' : '',
  trailingSlash: true,
};

module.exports = nextConfig;
