import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Old link that was published in llms.txt; enrolment lives on each course page.
      { source: "/academy/enroll", destination: "/academy/mern-stack", permanent: true },
    ];
  },
  async headers() {
    return [
      // API responses should never be indexed.
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
};

export default nextConfig;
