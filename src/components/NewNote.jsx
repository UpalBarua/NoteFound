import { CirclePlus } from "lucide-react";
import { createNewNote } from "../../firebase.config";
import toast from "react-hot-toast";
import { useState } from "react";

export function NewNote(props) {
  const [isSaving, setIsSaving] = useState(false);
  props.setIndex(5);

  async function onSubmit(event) {
    setIsSaving(true);
    event.preventDefault();

    const newNote = {
      title: event.target.elements.title.value,
      note: event.target.elements.note.value,
      date: new Date().toString(),
    };

    const response = await createNewNote(newNote);

    if (response.success) {
      toast.success(response.message);
      props.setIndex((index) => index + 5);
    } else {
      toast.error(response.message);
    }

    setIsSaving(false);
    document.getElementById("my_modal_4").close();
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
              <button className=" btn btn-primary btn-xs">
                {isSaving ? "Saving..." : "Save Note"}
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}
