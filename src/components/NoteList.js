import NoteItem from "./NoteItem";

function NoteList({ notes, deleteNote }) {

    if (notes.length === 0) {

        return (
            <p className="empty">
                No Notes Yet
            </p>
        );

    }

    return (

        <div className="note-list">

            {
                notes.map((note) => (

                    <NoteItem
                        key={note.id}
                        note={note}
                        deleteNote={deleteNote}
                    />

                ))
            }

        </div>

    );

}

export default NoteList;