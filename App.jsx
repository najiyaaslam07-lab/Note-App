
import "./App.css";
import { useState, useContext } from "react";
import { NotesContext } from "./NoteContext.jsx";

function App() {

  const {
    notes,
    loading,
    error,
    createNote,
    updateNote,
    deleteNote
  } = useContext(NotesContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);

  // ADD or UPDATE NOTE
  async function addNote() {

    if (title.trim() === "" || description.trim() === "") {
      alert("Enter your title and description...");
      return;
    }

    try {

      if (editId !== null) {

        const updatedData = {
          title: title,
          content: description
        };

        await updateNote(editId, updatedData);

        alert("Note updated successfully!");

        setEditId(null);

      } else {

        const newNote = {
          title: title,
          content: description,
          color: "yellow",
          tags: [],
          archived: false,
          stock: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };

        await createNote(newNote);

        alert("Note added successfully!");

      }

      setTitle("");
      setDescription("");

    } catch (err) {
      alert("Something went wrong!");
    }
  }

  // EDIT NOTE
  function editNote(item) {
    setTitle(item.title);
    setDescription(item.content);
    setEditId(item.id);
  }

  // CANCEL EDIT
  function cancelEdit() {
    setEditId(null);
    setTitle("");
    setDescription("");
  }

  // DELETE NOTE
  async function handleDelete(id) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      await deleteNote(id);

      alert("Note deleted successfully!");

      if (String(editId) === String(id)) {
        setEditId(null);
        setTitle("");
        setDescription("");
      }

    } catch (err) {
      alert("Failed to delete note");
    }
  }

  return (
    <div className="app">

      <h1 style={{ color: "Blue" }}>WELCOME</h1>

      <h2 style={{ color: "Green" }}>
        To Your Note App
      </h2>

      <p>Total Notes: {notes.length}</p>

      <div className="note-form">

        <h3>Your Note Title</h3>

        <input
          type="text"
          placeholder="Enter your Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <h3>Your Note</h3>

        <textarea
          placeholder="Write your note..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button onClick={addNote}>
          {editId !== null ? "Update Note" : "Add Note"}
        </button>

        {editId !== null && (
          <button onClick={cancelEdit}>
            Cancel
          </button>
        )}

      </div>

      <h2>Your Notes</h2>

      {loading && <p>Loading notes...</p>}

      {error && <p>{error}</p>}

      <div className="note-container">

        {notes.map((item) => (

          <div key={item.id}>

            <h3>{item.title}</h3>

            <p>{item.content}</p>

            <button onClick={() => editNote(item)}>
              Edit Note
            </button>

            <button onClick={() => handleDelete(item.id)}>
              Delete Note
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;
