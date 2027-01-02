import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { defineConfig } from "vite";
import { nitro } from "nitro/vite";

export default defineConfig({
  optimizeDeps: {
    rolldownOptions: {
      define: {
        "process.env.TSS_SERVER_FN_BASE": JSON.stringify("/_serverFn/"),
      },
    },
  },
  server: {
    watch: {
      ignored: ["**/.output/**"],
    },
  },
  resolve: {
    tsconfigPaths: true,
  },

  plugins: [tanstackStart({ server: { entry: "server" } }), nitro(), viteReact(), tailwindcss()],
});
