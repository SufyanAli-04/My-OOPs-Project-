const addIcon = document.querySelector(".add-icon");
const popupContainer = document.getElementById("popupContainer");
const closePopup = document.getElementById("closePopup");
const addBtn = document.getElementById("addNote");
const cardsContainer = document.querySelector(".cards");
let currentEditingId = null;

// Show popup
addIcon.addEventListener("click", () => {
  popupContainer.style.display = "flex";
});

// Close popup
closePopup.addEventListener("click", () => {
  popupContainer.style.display = "none";
});

// Load existing notes on page load
window.addEventListener("DOMContentLoaded", () => {
  const storedNotes = JSON.parse(localStorage.getItem("notes")) || [];
  storedNotes.forEach(note => renderNote(note));
});

// Add note and save to localStorage
addBtn.addEventListener("click", () => {
  const title = document.getElementById("noteTitle").value.trim();
  const content = document.getElementById("noteContent").value.trim();

  if (!title || !content) {
    alert("Please enter both title and content.");
    return;
  }

  let storedNotes = JSON.parse(localStorage.getItem("notes")) || [];

  if (currentEditingId) {
    // 🔄 Update note in localStorage
    storedNotes = storedNotes.filter(note => note.id !== currentEditingId);
    const updatedNote = {
      id: currentEditingId,
      title,
      content
    };
    storedNotes.unshift(updatedNote);
    localStorage.setItem("notes", JSON.stringify(storedNotes));

    // ✅ Remove old card from DOM
    const oldCard = document.querySelector(`.card[data-id='${currentEditingId}']`);
    if (oldCard) oldCard.remove();

    // ✅ Render updated card at top
    renderNote(updatedNote);

    currentEditingId = null;
  } else {
    // ➕ Add new note
    const newNote = {
      id: Date.now(),
      title,
      content
    };
    storedNotes.unshift(newNote);
    localStorage.setItem("notes", JSON.stringify(storedNotes));
    renderNote(newNote);
  }

  // ✅ Reset form and close popup
  document.getElementById("noteTitle").value = "";
  document.getElementById("noteContent").value = "";
  popupContainer.style.display = "none";
});




// Render a note card on the screen
function renderNote(note) {
  const card = document.createElement("div");
  card.classList.add("card");
    card.setAttribute("data-id", note.id);
  card.innerHTML = `
    <div class="card-content">
      <h1>${note.title}</h1>
      <p>${note.content}</p>
    </div>
    <div class="icon delete">
      <i class="ri-delete-bin-5-fill"></i>
    </div>
    <div class="icon pencil">
      <i class="ri-pencil-fill"></i>
    </div>
  `;
  cardsContainer.prepend(card);
}




// Handle edit and delete clicks
cardsContainer.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;

  const noteId = Number(card.getAttribute("data-id"));
  let notes = JSON.parse(localStorage.getItem("notes")) || [];

  // ✅ DELETE functionality
  if (e.target.closest(".delete")) {
    notes = notes.filter(note => note.id !== noteId);
    localStorage.setItem("notes", JSON.stringify(notes));
    alert("Delete Successfully")
    card.remove();
  }

  // ✅ EDIT functionality
if (e.target.closest(".pencil")) {
  const noteToEdit = notes.find(note => note.id === noteId);
  if (!noteToEdit) return;

  currentEditingId = noteId; // ✅ mark this note for editing

  document.getElementById("noteTitle").value = noteToEdit.title;
  document.getElementById("noteContent").value = noteToEdit.content;
  popupContainer.style.display = "flex";
}
  }
);

// search code 
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const storedNotes = JSON.parse(localStorage.getItem("notes")) || [];

  // Clear all current cards
  cardsContainer.innerHTML = "";

  // Filter and render only matching notes
  const filteredNotes = storedNotes.filter(note =>
    note.title.toLowerCase().includes(query) ||
    note.content.toLowerCase().includes(query)
  );

  filteredNotes.forEach(note => renderNote(note));
});


// ✅ Logout Functionality
const logoutBtn = document.getElementById("logoutBtn");
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("loggedInEmail"); // Clear the session
  alert("Logged out successfully!");
  window.location.href = "./index.html";    // Redirect to login page
});