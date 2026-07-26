import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // 相对路径产物：这样同一份构建既能本地起，也能放到 GitHub Pages 的
  // /SimpleHmi_WEILI/ 子路径下，不用为部署改配置。
  base: "./",
  server: {
    host: "127.0.0.1",
    port: 5173
  }
});

