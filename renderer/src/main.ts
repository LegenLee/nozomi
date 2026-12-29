import { createApp } from "vue";
import { rio } from "./plugins/rio.ts";
import { router } from "./plugins/router.ts";
import App from "./App.vue";
import "./reset.css";

createApp(App).use(rio).use(router).mount("#app");
