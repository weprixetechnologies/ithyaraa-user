/** @type {import('next').NextConfig} */
const nextConfig = {
    productionBrowserSourceMaps: false,
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: 'ithyaraa.com' },
            { protocol: 'http', hostname: '192.168.1.9' },
            { protocol: 'https', hostname: 'images.bewakoof.com' },
            { protocol: 'https', hostname: 'picsum.photos' },
            { protocol: 'https', hostname: 'ithyaraa.b-cdn.net' },
            { protocol: 'https', hostname: 'www.beyoung.in' }
        ],
        formats: ['image/avif', 'image/webp'],
        minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    },
    experimental: {
        optimizePackageImports: ['react-icons', 'react-spinners', 'react-toastify', 'lucide-react', 'framer-motion']
    },
    async redirects() {
        return [
            {
                source: '/products',
                destination: '/shop',
                permanent: true,
            },
        ];
    },
    async rewrites() {
        return [
            {
                source: '/affiliate',
                destination: '/profile?tab=applyaffiliate',
            },
        ];
    },
};

export default nextConfig;