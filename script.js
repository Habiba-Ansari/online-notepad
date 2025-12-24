const noteInput = document.getElementById("noteInput");
const notesList = document.getElementById("notesList");
const saveBtn = document.getElementById("saveBtn");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let activeNoteId = null;

/* Load notes on page load */
window.onload = function () {
    renderNotes();
};

/* Save note */
saveBtn.addEventListener("click", function () {
    const content = noteInput.value.trim();
    if (content === "") return;

    if (activeNoteId) {
        // Update existing note
        notes = notes.map(note =>
            note.id === activeNoteId ? { ...note, content } : note
        );
    } else {
        // Create new note
        notes.push({
            id: Date.now(),
            content: content
        });
    }

    localStorage.setItem("notes", JSON.stringify(notes));
    noteInput.value = "";
    activeNoteId = null;
    renderNotes();
});

/* Display notes in sidebar */
function renderNotes() {
    notesList.innerHTML = "";

    if (notes.length === 0) {
        notesList.innerHTML = `<li class="placeholder">No notes yet</li>`;
        return;
    }

    notes.forEach(note => {
        const li = document.createElement("li");
        li.textContent = note.content.substring(0, 20) + "...";
        li.onclick = () => openNote(note.id);
        notesList.appendChild(li);
    });
}

/* Open note */
function openNote(id) {
    const note = notes.find(n => n.id === id);
    noteInput.value = note.content;
    activeNoteId = id;
}
