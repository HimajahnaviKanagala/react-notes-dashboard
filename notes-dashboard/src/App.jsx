import AddNote from "./components/AddNote.jsx";
import NotesList from "./components/NotesList.jsx";
import NotesCount from "./components/NotesCount.jsx";

function App() {
  return (
    <div>
      <h1>Notes Dashboard</h1>
      <AddNote />
      <NotesList />
      <NotesCount />
    </div>
  );
}
export default App;
