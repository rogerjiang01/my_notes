import { defineStore } from "pinia";
import SearchNote from "../components/SearchNote.vue";

export const useNoteStore = defineStore("notes", {
    state: () => ({
        notes: [
            {
                id: 1,
                title: "完成作業",
                content: "完成歷史作業11章",
                pinned: false,
            },
            {
                id: 2,
                title: "閱讀新書",
                content: "閱讀《Vue.js入門》前兩章",
                pinned: false,
            },
            {
                id: 3,
                title: "整理課堂筆記",
                content: "將數學課重點整理到筆記本",
                pinned: true,
            },
            {
                id: 4,
                title: "準備報告",
                content: "準備下週的生物報告內容",
                pinned: false,
            },
            {
                id: 5,
                title: "複習英文單字",
                content: "複習本週學過的英文單字",
                pinned: true,
            },
            {
                id: 6,
                title: "記錄靈感",
                content: "記下今天想到的創意點子",
                pinned: false,
            },
        ],
        searchResults: [],
    }),
    getters: {
        pinnedNotes(state) {
            return state.notes.filter((note) => note.pinned);
        },
        unpinnedNotes(state) {
            return state.notes.filter((note) => !note.pinned);
        },
    },
    actions: {
        markedPinned(id) {
            const note = this.notes.find((note) => note.id === id);
            note.pinned = !note.pinned;
        },
        addNote(newTitle, newContent) {
            if (newTitle == null) return false;
            const last_id = this.notes.length + 1;
            this.notes.push({
                id: last_id,
                title: newTitle,
                content: newContent,
                pinned: false,
            });
            return true;
        },
        deleteNote(id) {
            const index = this.notes.findIndex((note) => note.id === id);
            this.notes.splice(index, 1);
        },
        editNote(id, newTitle, newContent) {
            const note = this.notes.find((note) => note.id === id);
            if (note !== -1) {
                note.title = newTitle;
                note.content = newContent;
                return true;
            }
        },
        searchNotes(keyword) {
            this.searchResults = this.notes.filter((note) => note.title.includes(keyword) || note.content.includes(keyword));
            console.log(this.searchResults);
        },
    },
});
