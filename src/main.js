import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import "./style.css";
import App from "./App.vue";
import Home from "./views/home.vue";
import MovieDetail from "./views/MovieDetail.vue";

const routes = [
  { path: "/", name: "home", component: Home },
  {
    path: "/movie/:id",
    name: "Movie Detail",
    component: MovieDetail,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

createApp(App).use(router).mount("#app");
