<script setup>
    import { ref, onMounted } from "vue";
    import { useNoteStore } from "../stores/NoteStore";
    import { storeToRefs } from "pinia";
    const noteStore = useNoteStore();
    const { markedPinned, notes } = noteStore;

    let selectedNoteId = ref(0);
    let deleteModal = null;
    onMounted(function () {
        deleteModal = new bootstrap.Modal(document.getElementById("deleteModalGrid"));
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
    <main id="result" class="container mt-4">
        <div class="row d-flex justify-content-start">
            <div class="col-4 mr-2 mb-4" v-for="note in noteStore.notes">
                <div class="card">
                    <i class="fa-solid fa-thumbtack me-3 mb-3 rotate" @click="markedPinned(note.id)" v-if="note.pinned"></i>
                    <i class="fa-solid fa-thumbtack me-3 mb-3" @click="markedPinned(note.id)" v-else></i>
                    <router-link :to="{ name: 'edit', params: { id: note.id } }">
                        <div class="card-body">
                            <h5 class="card-title">{{ note.title }}</h5>
                            <hr />
                            <p class="card-text">{{ note.content }}</p>
                        </div>
                    </router-link>
                    <div class="d-flex justify-content-end">
                        <span><i class="fa-solid fa-trash" @click="showDeleteModal(note.id)"></i></span>
                    </div>
                </div>
            </div>
        </div>
    </main>
    <!-- modal -->
    <div class="modal fade" tabindex="-1" id="deleteModalGrid">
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
    .card i {
        position: relative;
        top: 10px;
        left: 10px;
    }
    .rotate {
        transform: rotate(45deg);
        color: red;
    }
    .fa-thumbtack,
    .fa-trash {
        cursor: pointer;
    }
    .fa-trash:hover {
        color: rgb(255, 81, 0);
    }
    .card {
        transition: all 0.3s;
    }
    .card:hover {
        background: #fff5d7;
        box-shadow: 0px 2px 5px #e7e7e7;
        cursor: pointer;
    }
</style>
