import { createApp } from "vue";
import { createPinia } from "pinia";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";
import ElementPlus from "element-plus";
import zhCn from "element-plus/dist/locale/zh-cn.mjs";
import "element-plus/dist/index.css";
import "@/assets/style.css";
import "@/assets/main.css";
import { Icon } from "@iconify/vue";

import App from "./App.vue";
import router from "./router";

const app = createApp(App);

// 全局注册Iconify图标组件
app.component("Icon", Icon);

app.use(ElementPlus, {
    locale: zhCn,
});

app.use(createPinia());
app.use(router);
const pinia = createPinia();
app.use(pinia);

pinia.use(piniaPluginPersistedstate);
app.mount("#app");
