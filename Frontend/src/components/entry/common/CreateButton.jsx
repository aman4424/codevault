import { Plus } from "lucide-react"

const CreateButton = ({setShow, buttonText}) => {
  return (
    <button className="bg-primary rounded-full max-sm:size-6 sm:p-1 sm:pr-2 h-6 flex items-center justify-center hover:cursor-pointer hover:shadow hover:shadow-primary"
      title={buttonText}
      onClick={(e)=>{
        e.preventDefault();
        setShow(true)}}
    >
      <Plus className="" size={18}/>
      <p className="max-sm:hidden">{buttonText}</p>
    </button>
  )
}

export default CreateButton
