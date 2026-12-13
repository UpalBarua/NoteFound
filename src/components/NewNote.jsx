import { CirclePlus } from "lucide-react";
import { createNewNote } from "../../firebase.config";

export function NewNote() {
  function onSubmit(event) {
    event.preventDefault();

    const newNote = {
      title: event.target.elements.title.value,
      note: event.target.elements.note.value,
      date: new Date(),
    };

    createNewNote(newNote);
  }

  return (
    <div>
      <button
        className="btn btn-primary"
        onClick={() => document.getElementById("my_modal_4").showModal()}
      >
        <CirclePlus /> New Note
      </button>
      <dialog id="my_modal_4" className="modal">
        <div className="modal-box w-[350px] max-w-5xl">
          <h3 className="font-bold text-lg">Create a New Note</h3>
          <form onSubmit={onSubmit}>
            <fieldset className="fieldset">
              <label className="label">Title</label>
              <input
                type="text"
                className="input"
                placeholder="My awesome page"
                name="title"
              />

              <label className="label">Note</label>
              <textarea
                className="textarea h-52"
                placeholder="Note"
                name="note"
              ></textarea>
            </fieldset>
            <div className="flex justify-end gap-2 pt-4">
              <button className=" btn btn-outline btn-primary btn-xs">
                Close
              </button>
              <button className=" btn btn-primary btn-xs">Save Note</button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}
