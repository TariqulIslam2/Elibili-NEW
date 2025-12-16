/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,

    // Disable turbopack if you face CSS / slider issues
    experimental: {
        turbo: false,
    },

    // Prevent build fail due to eslint (optional but useful)
    eslint: {
        ignoreDuringBuilds: true,
    },

    images: {
        unoptimized: true, // safe if you are not using image optimization server
    },
};

export default nextConfig;
