<script setup>
    import toolbar from "./components/toolbar.vue";
    import NoteList from "./components/NoteList.vue";
</script>

<template>
    <header>
        <toolbar></toolbar>
    </header>
    <div class="container-fluid">
        <div class="row">
            <div class="col-3">
                <NoteList />
            </div>
            <div class="col-9">
                <router-view />
            </div>
        </div>
    </div>
    <footer class="text-center p-3 mt-4 bg-dark">
        <p class="text-white m-0">Copyright© vue.js.com</p>
    </footer>
</template>

<style scoped></style>
