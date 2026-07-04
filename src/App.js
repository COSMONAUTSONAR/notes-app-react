import { useEffect, useState } from "react";
import "./App.css";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {

    const [notes, setNotes] = useState(() => {
        const savedNotes = localStorage.getItem("notes");
        return savedNotes ? JSON.parse(savedNotes) : [];
    });

    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);

    const addNote = (text) => {

        if (text.trim() === "") return;

        const newNote = {
            id: Date.now(),
            text
        };

        setNotes([newNote, ...notes]);
    };

    const deleteNote = (id) => {

        setNotes(
            notes.filter((note) => note.id !== id)
        );

    };

    return (

        <div className="container">

            <h1>Notes / To-Do App</h1>

            <NoteForm addNote={addNote} />

            <NoteList
                notes={notes}
                deleteNote={deleteNote}
            />

        </div>

    );

}

export default App;