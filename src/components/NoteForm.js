import { useState } from "react";

function NoteForm({ addNote }) {

    const [text, setText] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        addNote(text);

        setText("");

    };

    return (

        <form
            className="note-form"
            onSubmit={handleSubmit}
        >

            <input
                type="text"
                placeholder="Enter a note..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <button>Add</button>

        </form>

    );

}

export default NoteForm;