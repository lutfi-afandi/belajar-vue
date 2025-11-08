import { createWebHistory, createRouter } from "vue-router";
import Profile from "../components/Profile.vue";
import Home from "../components/Home.vue";
import Galeri from "../components/Galeri.vue";
import Post from "../components/Post.vue";
import Guru from "../components/Guru.vue";
import GuruForm from "../components/GuruForm.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/profil",
    name: "Profile",
    component: Profile,
  },
  {
    path: "/galeri",
    name: "Galeri",
    component: Galeri,
  },
  {
    path: "/post",
    name: "Post",
    component: Post,
  },
  {
    path: "/guru",
    name: "Guru",
    component: Guru,
  },
  {
    path: "/guru/create",
    name: "Tambah Guru",
    component: GuruForm,
  },
  {
    path: "/guru/:id/edit",
    component: GuruForm,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
