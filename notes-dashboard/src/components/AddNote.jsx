import { NotesContext } from "../context/NotesContext.jsx";
import { useState, useContext, useRef, useEffect } from "react";

function AddNote() {
  const { addNote } = useContext(NotesContext);
  const [input, setInput] = useState("");

  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleAdd = () => {
    if (input.trim() === "") return;

    addNote(input);
    setInput("");
  };

  return (
    <div>
      <input
        type="text"
        ref={inputRef}
        value={input}
        placeholder="Enter Note..."
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleAdd}>Add Note</button>
    </div>
  );
}
export default AddNote;
