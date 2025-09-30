import { createRouter, createWebHistory } from "vue-router";
import AddNote from "../components/AddNote.vue";
import EditNote from "../components/EditNote.vue";
import Search from "../components/SearchNote.vue";
import NoteGrid from "../components/NoteGrid.vue";

const routes = [
    { path: "/", name: "home", component: NoteGrid },
    { path: "/add", name: "add", component: AddNote },
    { path: "/edit:id", name: "edit", component: EditNote },
    { path: "/search", name: "search", component: Search },
];

const router = createRouter({
    routes,
    history: createWebHistory(),
});

export default router;
