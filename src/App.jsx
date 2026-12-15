import { useEffect, useState } from "react";
import { getAllNotes } from "../firebase.config";
import { NewNote } from "./components/NewNote";
import { NotebookPen } from "lucide-react";

function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(
    function () {
      async function fetchNotes() {
        setLoading(true);
        const data = await getAllNotes();
        setNotes(data);
        setLoading(false);
      }

      console.log(index);
      fetchNotes();
    },
    [index],
  );

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex justify-between py-5 items-center">
        <h1 className="flex font-bold text-2xl tracking-tight justify-between items-center gap-2">
          <NotebookPen className="text-purple-800 size-10" />
          NoteFound
        </h1>
        <NewNote setIndex={setIndex}></NewNote>
      </div>

      {loading ? (
        <div className="h-52 flex flex-col justify-center items-center text-sm gap-2">
          <span className="loading loading-spinner text-primary"></span>
          Please Wait
        </div>
      ) : (
        <div>
          {notes.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 pt-5">
              {notes.map(function (note) {
                return (
                  <div className="bg-gray-50 border border-gray-200 shadow p-5 rounded-xl">
                    <h2 className="font-bold text-lg">{note.title}</h2>
                    <p className="opacity-80">{note.note}</p>
                    <time className="text-xs opacity-70 mt-10">
                      {note.date.split(" ").slice(0, 4).join(" ")}
                    </time>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-sm h-52 flex items-center opacity-80 justify-center text-center">
              No note created
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
