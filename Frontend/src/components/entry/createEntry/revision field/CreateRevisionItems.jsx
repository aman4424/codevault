import { useState } from "react"
import CreateButton from "../../common/CreateButton"
import CreateRevisionItemsModal from "./CreateRevisionItemsModal"
const CreateRevisionItems = () => {
  const [showCreateRevisionItemModal, setShowCreateRevisionItemModal] = useState(false)
  return (
    <div>
      <h2 className="font-semibold text-sm flex items-center gap-2">
        Revision Items:
        <CreateButton  buttonText='new Revision Item'/>
      </h2>

     {
      showCreateRevisionItemModal&&
      <CreateRevisionItemsModal/>
     }

    </div>
  )
}

export default CreateRevisionItems
