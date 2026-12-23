/** @type {import('next').NextConfig} */
const nextConfig = {
   basePath: "/otis",
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
