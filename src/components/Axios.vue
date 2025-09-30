<script setup>
    import axios from "axios";
    import { onMounted, ref } from "vue";
    const posts = ref([]);
    try {
        onMounted(async () => {
            const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
            posts.value = response.data;
            console.log(posts.value);
        });
    } catch (error) {
        console.error("Error fetching data:", error);
    }
</script>

<template>
    <h1>Axios</h1>
    <ul class="post-list">
        <li></li>
    </ul>
</template>

<style scoped></style>
