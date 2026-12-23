/** @type {import('next').NextConfig} */
const nextConfig = {
   basePath: "/fedex",
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
