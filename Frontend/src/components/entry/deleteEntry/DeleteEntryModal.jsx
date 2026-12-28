import { Trash } from "lucide-react";
import { useState } from "react";
import { deleteEntry } from "../../../services/entryApi";
const DeleteEntryModal = ({setShow,entry,setEntryToBeDeleted,setEntryQueryParams
}) => {

    const [isSubmitting, setIsSubmitting] = useState("")
    const [errorMessage, setErrorMessage] = useState("")

     const submit=async(e)=>{
            e.preventDefault();
            setErrorMessage("");
            setIsSubmitting(true);
            try {
                const notebookID = entry.notebook?._id ?? entry.notebook;
                await deleteEntry(notebookID,entry._id);
                setEntryQueryParams((prev)=>({...prev,
                }))
                setEntryToBeDeleted(null);
                setShow(false);
            } catch (error) {
                console.error("Failed to delete entry.", error);
                setErrorMessage(error.response?.data?.message || "Failed to delete entry.");
            } finally {
                setIsSubmitting(false);
            }
        }
  return (
    // container
    <div
      className="
        fixed inset-0 z-[200]
        flex  items-end justify-center p-3
        bg-black/60 backdrop-blur-sm
        sm:absolute sm:inset-0 sm:flex sm:items-center sm:justify-center
      "
      onClick={() => {
        setShow(false);
      }}
    >
      <div
        className="
          max-h-[90vh] w-full max-w-[760px]
          overflow-y-auto
          rounded-2xl border border-border
          bg-card shadow-2xl p-3
        "
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        {/* content */}
             <div className="mb-6 flex flex-col gap-2">
            <div>
                <div className="bg-red-600/20 w-fit p-2 rounded-xl">
                <Trash color="red" />
            </div>
          <h2 className="text-xl font-semibold text-slate-100">Delete entry?</h2>
            </div>
          <p className="text-sm text-slate-400 mt-1">
            Are you sure you want to delete " <span className="text-white font-bold ">{entry.title}</span> "?
          </p>
          <p className="text-red-600 ">
                This action cannot be undone.
          </p>
        </div>
        <div className="flex justify-end gap-5">
            {errorMessage&&<p role="alert" className="text-red-600">{errorMessage}</p>}
            <button className="text-slate-200 hover:text-white hover:cursor-pointer "
                onClick={()=>{setEntryToBeDeleted(null); setShow(false);}} disabled={isSubmitting}
            >Cancel</button>
             <button className="bg-red-500 p-2 rounded hover:bg-red-400 hover:cursor-pointer"
             onClick={submit} disabled={isSubmitting}
             > {isSubmitting?"Deleting Entry...":"Delete Entry"}</button>
        </div>
    </div>
    </div>
  )
}

export default DeleteEntryModal
