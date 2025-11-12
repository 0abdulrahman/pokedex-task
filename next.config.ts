import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pokeapi.co",
      },
    ],
  },
  redirects: () => {
    return [
      {
        // Redirect requests on the pokemon route to the home page
        source: "/pokemon",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
