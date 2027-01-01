import { Plus } from "lucide-react"

const CreateButton = ({setShow, buttonText}) => {
  return (
    <button
      type="button"
      className="
        inline-flex h-9 items-center justify-center gap-1.5 rounded-lg
        bg-primary px-3 text-sm font-semibold text-white
        transition-colors hover:bg-primary-hover
        focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20
        max-sm:size-9 max-sm:p-0
      "
      title={buttonText}
      onClick={(e)=>{
        e.preventDefault();
        e.stopPropagation();
        setShow(true);
      }}
    >
      <Plus size={18} className="shrink-0"/>
      <span className="max-sm:hidden">{buttonText}</span>
    </button>
  )
}

export default CreateButton
