/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: [
        '@todays-menu/shared',
        '@todays-menu/scoring',
        '@todays-menu/trends',
        '@todays-menu/content',
        '@todays-menu/video',
    ],
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: '*.supabase.co' },
            { protocol: 'https', hostname: 'img.youtube.com' },
            { protocol: 'https', hostname: 'images.pexels.com' },
        ],
    },
};

module.exports = nextConfig;
