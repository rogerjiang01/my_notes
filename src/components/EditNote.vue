<script setup>
    import { useNoteStore } from "../stores/noteStore.js";
    import { ref, watchEffect } from "vue";
    import { useRouter, useRoute } from "vue-router";
    const noteStore = useNoteStore();
    const router = useRouter();
    const route = useRoute();
    let noteTitle = ref("");
    let noteContent = ref("");
    let is_edited = ref(false);
    let noteId = Number(route.params.id);
    const showSuccessAlert = ref(false);
    const editNote = () => {
        noteId = Number(route.params.id);
        if (noteTitle.value && noteContent.value) {
            is_edited.value = noteStore.editNote(noteId, noteTitle.value, noteContent.value);
        }
        if (is_edited.value) {
            showSuccessAlert.value = true;
            setTimeout(() => {
                showSuccessAlert.value = false;
                router.push({ path: "/" });
            }, 2000);
        }
    };

    watchEffect(() => {
        const noteId = Number(route.params.id);
        const currentNote = noteStore.notes.find((note) => note.id === noteId);
        noteTitle = ref(currentNote ? currentNote.title : "");
        noteContent = ref(currentNote ? currentNote.content : "");
    });
</script>
<template>
    <div class="container p-5">
        <div class="alert alert-success text-left" role="alert" v-show="showSuccessAlert">更新成功!</div>
        <h2 class="mb-5">編輯筆記</h2>
        <form @submit.prevent="editNote">
            <div class="mb-3">
                <input type="text" class="form-control" id="title" placeholder="請輸入標題..." v-model="noteTitle" />
            </div>
            <div class="mb-3">
                <textarea class="form-control" id="note" rows="20" v-model="noteContent"></textarea>
            </div>
            <div class="d-flex justify-content-end">
                <button class="btn btn-outline-success">
                    更新
                    <i class="fa-solid fa-floppy-disk"></i>
                </button>
            </div>
        </form>
    </div>
</template>

<style scoped></style>
