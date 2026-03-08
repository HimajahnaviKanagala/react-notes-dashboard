import { useContext, useState } from "react";
import { NotesContext } from "../context/NotesContext.jsx";

function NotesList() {
  const { notes } = useContext(NotesContext);
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <ul>
      {notes.map((note, index) => (
        <li
          key={index}
          onClick={() => setSelectedIndex(index)}
          style={{
            cursor: "pointer",
            backgroundColor: selectedIndex === index ? "yellow" : "skyblue",
          }}
        >
          {note}
        </li>
      ))}
    </ul>
  );
}
export default NotesList;
