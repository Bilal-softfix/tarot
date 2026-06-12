import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images:{
    unoptimized: true,
    remotePatterns:[
      {
         protocol:"http",
         hostname:"192.168.1.7",
         port:"7509",
         pathname:"/uploads/**"
      }
    ]
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'react-hot-toast'],
  },
};

export default nextConfig;