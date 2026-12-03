import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The first slide of a meeting's deck, shown before anyone opens Google's
    // viewer (components/club/SlidesEmbed.tsx). Drive redirects it to
    // googleusercontent.com, which the optimizer follows.
    remotePatterns: [{ protocol: "https", hostname: "drive.google.com", pathname: "/thumbnail" }],
  },
  async redirects() {
    return [
      // The old hand-maintained meetings archive now lives on the calendar.
      { source: "/meetings", destination: "/calendar", permanent: true },
    ];
  },
};

export default nextConfig;
