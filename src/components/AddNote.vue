<script setup>
    import { useNoteStore } from "../stores/NoteStore";
    import { ref } from "vue";
    import { useRouter } from "vue-router";
    const router = useRouter();
    const noteStore = useNoteStore();
    const newTitle = ref("新筆記");
    const newContent = ref("筆記內容");
    const showSuccessAlert = ref(false);
    let is_added = ref(false);
    const clearTitle = () => {
        newTitle.value = "";
    };
    const clearTextarea = () => {
        newContent.value = "";
    };
    // 新增筆記
    const createNote = () => {
        if (newTitle) {
            is_added.value = noteStore.addNote(newTitle, newContent);
        }
        if (is_added.value) {
            showSuccessAlert.value = true;
            setTimeout(() => {
                showSuccessAlert.value = false;
                router.push({ name: "home" });
            }, 2000);
        }
    };
</script>
<template>
    <div class="container p-5">
        <div class="alert alert-success text-left" role="alert" v-bind:class="{ 'd-none': !showSuccessAlert }">儲存成功!</div>
        <h2 class="mb-5">新增筆記</h2>
        <form @submit.prevent="createNote()">
            <div class="mb-3">
                <input type="text" class="form-control" id="title" placeholder="請輸入標題..." v-model="newTitle" @focus="clearTitle()" />
            </div>
            <div class="mb-3">
                <textarea class="form-control" id="note" rows="20" v-model="newContent" @focus="clearTextarea()"></textarea>
            </div>
            <div class="d-flex justify-content-end">
                <button class="btn btn-outline-success">
                    儲存
                    <i class="fa-solid fa-floppy-disk"></i>
                </button>
            </div>
        </form>
    </div>
</template>

<style scoped></style>
