import { createApp } from "vue";
import App from "./App.vue";
import "@/styles/index.scss"; // 全局样式;引入全局样式文件 index.scss。
import router from "./routes";

console.log("Hello, Vite + Vue 3 + TypeScript!");
const app = createApp(App);
app.use(router); // 路由;使用动态导入的方式引入路由模块，这样可以实现路由的按需加载，优化应用的性能。
app.mount("#app");
