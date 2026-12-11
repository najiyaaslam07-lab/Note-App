import "./App.css";
import {useState} from 'react';
function App() {
  const [note, setNote] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null)

  function addNote() {

      if (title.trim() === "" || description.trim() === "") {
        alert ("Enter your title and description...");
        return;
      }
 
      if(editId !== null) {
        const updatedNote = note.map((item) => {
          if(item.id === editId) {
            return {
              ...item,
              title: title,
              description: description
            };
          }
          return item;
        });
        setNote(updatedNote);
        setEditId(null);
      }else {
        const newNote = {
          id : Date.now(),
          title : title,
          description : description
       };

      setNote ([...note, newNote]);
      }
      setTitle("");
      setDescription("");
     }

   function deleteNote(id) {
     const updateNote = note.filter((item) => item.id !== id);
     setNote(updateNote);

     if(editId === id) {
      setEditId(null);
      setTitle("");
      setDescription("");
     }
   }

   function editNote(item) {
    setTitle(item.title);
    setDescription(item.description);
    setEditId(item.id);
   }

   function cancelEdit() {
    setEditId(null);
    setTitle("");
    setDescription("");
   }

   return (
    <div className = "app">
     <h1 style = {{color : 'Blue'}}>WELCOME</h1>
     <h2 style = {{ color : 'violet'}}>To Your Note App</h2>
     <p>Total Notes: {note.length}</p>
     
    <div className = "note-form">
     <h3>Your Note Title</h3>
     <input 
       type='text'
       placeholder='Enter your Title'
       value = {title}
       onChange = {(e) => setTitle(e.target.value)} />

     <br/> <br/>

     <h3>Your Note</h3>
     <textarea 
       placeholder = 'Write your note...'
       value = {description}
       onChange = {(a) => setDescription(a.target.value)} />

     <button onClick = {addNote}>{editId !== null ? "Update Note" : "Add Note"}</button>

     {editId !== null && (
      <button onClick = {cancelEdit}>Cancel</button>
     )}
    </div>

      <h2>Your Notes</h2>
    <div className = "note-container">
     {note.map((item) => {
      return (
      <div key={item.id}>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <button onClick = {() => editNote(item)}>Edit Note</button>
        <button onClick = {() => deleteNote(item.id)}>Delete Note</button>
      </div>
      );
     })}
    </div>
    </div>
  );
}
export default App;