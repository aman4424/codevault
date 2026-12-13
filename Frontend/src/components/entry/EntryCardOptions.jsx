import { EllipsisVertical } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
const EntryCardOptions = ({page,setEntryToBeUpdated,setShowUpdateEntryModal,entry,setDelete,setEntryToBeDeleted}) => {
    const navigate=useNavigate();
  const [ellipsisClicked, setEllipsisClicked] = useState(false)

    const handleOptionsAction=(action)=>{
            if(action==='delete'){
                setDelete(true);
                setEntryToBeDeleted(entry);
            }
            else if(action==='update'){
              setEntryToBeUpdated(entry);
              setShowUpdateEntryModal(true);
              console.log(entry)
              
            }
            if(action==='open'){
              console.log(entry)
              navigate(`/notebooks/${entry.notebook}/entries/${entry._id}`)
            }
    }
  return (
     <div className="relative" >
          <EllipsisVertical onClick={(e)=>{e.stopPropagation();setEllipsisClicked(!ellipsisClicked)}}size={20}/>
          <ul hidden={!ellipsisClicked} className="absolute bg-background flex flex-col w-30 gap-1 right-full border border-border rounded p-1 ">
              <li className="bg-card flex justify-center hover:bg-primary text-sm text-text font-semibold rounded " onClick={(e)=>{e.stopPropagation();setEllipsisClicked(!ellipsisClicked);
                handleOptionsAction('open')
              }}>Open Entry</li>
              <li className="bg-card flex justify-center hover:bg-primary text-sm text-text font-semibold rounded " onClick={(e)=>{e.stopPropagation();setEllipsisClicked(!ellipsisClicked);
                handleOptionsAction('update')
              }}>Update Entry</li>
              <li className="bg-card flex justify-center hover:bg-primary text-sm text-text font-semibold rounded " onClick={(e)=>{e.stopPropagation();setEllipsisClicked(!ellipsisClicked);
                handleOptionsAction('delete')
              }}>Delete Entry</li>
          </ul>
        </div>
  )
}

export default EntryCardOptions
