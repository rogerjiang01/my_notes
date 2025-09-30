<script setup>
    import { useNoteStore } from "../stores/noteStore.js";
    import { ref, onMounted } from "vue";
    const noteStore = useNoteStore();

    let selectedNoteId = ref(0);
    let deleteModal = null;
    onMounted(function () {
        deleteModal = new bootstrap.Modal(document.getElementById("deleteModal"));
    });
    const showDeleteModal = (noteId) => {
        selectedNoteId.value = noteId;
        deleteModal.show();
    };
    const confirmDelete = () => {
        noteStore.deleteNote(selectedNoteId.value);
        deleteModal.hide();
    };
</script>

<template>
    <div class="sidebar mt-4">
        <div class="container">
            <div class="text-center">
                <router-link :to="{ name: 'add' }">
                    <button type="button" class="btn btn-warning">新增</button>
                </router-link>
            </div>
        </div>

        <div class="row">
            <div class="col-12 mb-4">
                <h5 class="pt-3">
                    <i class="fa-solid fa-thumbtack"></i>
                    &nbsp;&nbsp;重要
                </h5>
                <ul class="list-group">
                    <li class="list-group-item d-flex justify-content-between" v-for="note in noteStore.pinnedNotes">
                        <router-link :to="{ name: 'edit', params: { id: note.id } }">
                            <span>{{ note.title }}</span>
                        </router-link>

                        <div class="icon-group d-flex justify-content-around align-items-center me-3">
                            <i class="fa-solid fa-thumbtack me-3 rotate" @click="noteStore.markedPinned(note.id)"></i>
                            <span><i class="fa-solid fa-trash" @click="showDeleteModal(note.id)"></i></span>
                        </div>
                    </li>
                </ul>
            </div>
            <div class="col-12 mb-4">
                <h5 class="pt-3">
                    <i class="fa-solid fa-list"></i>
                    &nbsp;全部
                </h5>
                <ul class="list-group">
                    <li class="list-group-item d-flex justify-content-between" v-for="note in noteStore.unpinnedNotes">
                        <router-link :to="{ name: 'edit', params: { id: note.id } }">
                            <span>{{ note.title }}</span>
                        </router-link>
                        <div class="icon-group d-flex justify-content-around align-items-center me-3">
                            <i class="fa-solid fa-thumbtack me-3" @click="noteStore.markedPinned(note.id)"></i>
                            <span><i class="fa-solid fa-trash" @click="showDeleteModal(note.id)"></i></span>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    </div>
    <!-- modal -->
    <div class="modal fade" tabindex="-1" id="deleteModal">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">刪除資料</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <p>確定刪除此筆資料?</p>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">取消</button>
                    <button type="button" class="btn btn-primary" @click="confirmDelete()">確定</button>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
    .sidebar {
        width: 100%;
        background: #f0f0f0;
        height: 80vh;
    }
    .icon-group i {
        cursor: pointer;
    }
    .icon-group i:hover {
        color: rgb(255, 81, 0);
    }
    .modal {
        transition: opacity 0.3s ease;
    }
    .rotate {
        color: rgb(255, 77, 77);
        transform: rotate(45deg);
    }
    .btn-warning {
        width: 100%;
        margin-top: 12px;
    }
</style>
