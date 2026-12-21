
import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const NotesContext = createContext();

const API_URL = "http://localhost:3000/notes";

function NotesProvider({ children }) {

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // GET - Fetch all notes
  async function fetchNotes() {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(API_URL);

      setNotes(response.data);

    } catch (err) {
      setError("Failed to fetch notes");

    } finally {
      setLoading(false);
    }
  }

  // POST - Create a new note
  async function createNote(newNote) {
    try {
      setError(null);

      const response = await axios.post(API_URL, newNote);

      setNotes((prevNotes) => [
        ...prevNotes,
        response.data
      ]);

      return response.data;

    } catch (err) {
      setError("Failed to create note");
      throw err;
    }
  }

  // PUT - Update an existing note
  async function updateNote(id, updates) {
    try {
      setError(null);

      const existingNote = notes.find(
        (item) => String(item.id) === String(id)
      );

      if (!existingNote) {
        throw new Error("Note not found");
      }

      const updatedData = {
        ...existingNote,
        ...updates,
        updatedAt: new Date().toISOString()
      };

      const response = await axios.put(
        `${API_URL}/${id}`,
        updatedData
      );

      setNotes((prevNotes) =>
        prevNotes.map((item) =>
          String(item.id) === String(id)
            ? response.data
            : item
        )
      );

      return response.data;

    } catch (err) {
      setError("Failed to update note");
      throw err;
    }
  }

  // DELETE - Delete an existing note
  async function deleteNote(id) {
    try {
      setError(null);

      await axios.delete(`${API_URL}/${id}`);

      setNotes((prevNotes) =>
        prevNotes.filter(
          (item) => String(item.id) !== String(id)
        )
      );

    } catch (err) {
      setError("Failed to delete note");
      throw err;
    }
  }

  // Fetch notes when component loads
  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <NotesContext.Provider
      value={{
        notes,
        loading,
        error,
        fetchNotes,
        createNote,
        updateNote,
        deleteNote
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export default NotesProvider;
