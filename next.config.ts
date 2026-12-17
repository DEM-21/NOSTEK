import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  output: 'export',

  // En-têtes de sécurité envoyés avec chaque page
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Empêche le navigateur de deviner le type d'un fichier
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Limite les informations transmises quand on clique vers un autre site
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Interdit d'afficher ton site dans le cadre d'un autre site
          { key: "X-Frame-Options", value: "DENY" },
          // Coupe les accès caméra, micro et position, dont le site n'a pas besoin
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;