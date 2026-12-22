// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// 部署到其他域名时，只需要修改这里的 site 和 src/consts.ts 中的 url。
export default defineConfig({
  site: "https://cyx66.cc.cd",
  output: "static",
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: "github-dark",
      wrap: true,
    },
  },
});
