import { Plus } from "lucide-react"

const CreateNotebookButton = ({setShow}) => {
  return (
    <button className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      title="New Notebook"
      onClick={()=>{setShow(true)}}
    >
      <Plus size={16}/>
      <span className="max-sm:hidden">New Notebook</span>
    </button>
  )
}

export default CreateNotebookButton
