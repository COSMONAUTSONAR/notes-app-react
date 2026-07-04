import { FaTrash } from "react-icons/fa";

function NoteItem({ note, deleteNote }) {

    return (

        <div className="note-item">

            <span>{note.text}</span>

            <button onClick={() => deleteNote(note.id)}>
                <FaTrash />
            </button>

        </div>

    );

}

export default NoteItem;