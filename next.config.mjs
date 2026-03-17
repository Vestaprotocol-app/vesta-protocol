/** @type {import('next').NextConfig} */
const nextConfig = {
  // ─── Images ────────────────────────────────────────────────────────────────
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.supabase.co" },
      { protocol: "https", hostname: "assets.coingecko.com" },
    ],
  },

  // ─── Security & performance headers ────────────────────────────────────────
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Prevent clickjacking
          { key: "X-Frame-Options",           value: "DENY" },
          // XSS protection
          { key: "X-Content-Type-Options",    value: "nosniff" },
          { key: "X-XSS-Protection",          value: "1; mode=block" },
          // Referrer
          { key: "Referrer-Policy",           value: "strict-origin-when-cross-origin" },
          // Permissions
          { key: "Permissions-Policy",        value: "camera=(), microphone=(), geolocation=()" },
          // HSTS (enable once HTTPS is confirmed)
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          // CSP — allows wagmi/rainbowkit inline scripts and WalletConnect
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline'",  // required by Next.js + WalletConnect
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: blob: https:",
              "connect-src 'self' https: wss:",                   // RPC + WalletConnect websocket
              "frame-src 'none'",
              "object-src 'none'",
              "base-uri 'self'",
            ].join("; "),
          },
        ],
      },
      // Cache static assets aggressively
      {
        source: "/_next/static/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/og.png",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400" },
        ],
      },
    ];
  },

  // ─── Redirects ──────────────────────────────────────────────────────────────
  async redirects() {
    return [
      // Redirect bare /app to /app (dashboard)
      {
        source:      "/dashboard",
        destination: "/app",
        permanent:   true,
      },
    ];
  },

  // ─── Webpack — silence WalletConnect/wagmi peer dep warnings ───────────────
  webpack(config) {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs:     false,
      net:    false,
      tls:    false,
      crypto: false,
    };
    return config;
  },
};

export default nextConfig;
