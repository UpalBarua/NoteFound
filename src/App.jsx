import { useEffect, useState } from "react";
import { getAllNotes } from "../firebase.config";
import { NewNote } from "./components/NewNote";
import { NotebookPen } from "lucide-react";

function App() {
  const [notes, setNotes] = useState([]);

  useEffect(function () {
    async function fetchNotes() {
      const data = await getAllNotes();
      setNotes(data);
    }

    fetchNotes();
  }, []);

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex justify-between py-5 items-center">
        <h1 className="flex font-bold text-2xl tracking-tight justify-between items-center gap-2">
          <NotebookPen className="text-purple-800 size-10" />
          NoteFound
        </h1>
        <NewNote></NewNote>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {notes.map(function (note) {
          console.log(note);
          return (
            <div className="bg-gray-50 border border-gray-100 shadow-md p-5 rounded-xl">
              <h2 className="font-bold text-lg">{note.title}</h2>
              <p className="opacity-80">{note.note}</p>
              {/* <time>{note.date}</time> */}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
