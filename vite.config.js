import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        category: resolve(__dirname, "category.html"),
        product: resolve(__dirname, "product.html"),
        abo: resolve(__dirname, "abo.html"),
        event: resolve(__dirname, "event.html"),
        contact: resolve(__dirname, "contact.html")
      }
    }
  }
});
