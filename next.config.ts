/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ["localhost"],
        remotePatterns: [
            {
                protocol: "https",
                hostname: "hardlywave",
                port: "",
            },
        ],
    },
};

module.exports = nextConfig;
