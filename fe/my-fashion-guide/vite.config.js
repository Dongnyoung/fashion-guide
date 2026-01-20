import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      devOptions: {
        enabled: true, // 개발 중에도 PWA 테스트 가능
      },
      manifest: {
        name: "Style Guide",
        short_name: "StyleGuide",
        description: "패션 콘텐츠 큐레이션 플랫폼 (정보 가이드/디렉토리)",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#f6f6f4",
        theme_color: "#111111",
        icons: [
          {
            src: "/pwa-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/pwa-512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "/pwa-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
    }),
  ],
});
