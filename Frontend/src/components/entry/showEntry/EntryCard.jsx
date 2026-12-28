import { useState } from "react"
import { EllipsisVertical } from "lucide-react"
import { Clock } from "lucide-react"
import { Star } from "lucide-react"
import EntryCardOptions from "./EntryCardOptions"
import { updateEntry,updateFavorite } from "../../../services/entryApi"
import { useNavigate } from "react-router-dom"
const EntryCard = ({page,setEntryToBeUpdated,setShowUpdateEntryModal,entry,setEntryToBeDeleted,setDelete,isFavorite,notebookID,kind,_id,title,description,lastVisitedAt}) => {
  const [fav, setFav] = useState(isFavorite)
  const [isUpdatingFavorite, setIsUpdatingFavorite] = useState(false)
  const [favoriteError, setFavoriteError] = useState("")

  const handleFavoriteToggle = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (isUpdatingFavorite) return

    const previousFavorite = fav
    const nextFavorite = !previousFavorite
    setFav(nextFavorite)
    setFavoriteError("")
    setIsUpdatingFavorite(true)

    try {
      const response = await updateFavorite(notebookID, _id, {
        isFavorite: nextFavorite,
      })
      setFav(response.data.entry.isFavorite)
    } catch (error) {
      setFav(previousFavorite)
      setFavoriteError(
        error.response?.data?.message || "Failed to update favorite."
      )
    } finally {
      setIsUpdatingFavorite(false)
    }
  }
 const navigate=useNavigate();
  return (
    <div className='border border-border rounded py-4 px-4 hover:cursor-pointer  hover:ring hover:ring-primary flex flex-col gap-3 bg-card ' onClick={(e)=>{e.preventDefault();
                                                                                                                                                            
                                                                                                                                                            navigate(`/notebooks/${notebookID}/entries/${_id}`);
                                                                                                                                                            }
    }>
      {/* top */}
      <div className='flex justify-between'>
        <div className={`${kind=='note'?"bg-blue-500/10 text-blue-500":kind==='problem'?"bg-red-500/10 text-red-500":"bg-green-500/10 text-green-500"} rounded-full px-1 flex items-center text-xs font-medium`}>
          {kind.toUpperCase()}
        </div>
          <EntryCardOptions page={page} setDelete={setDelete} setEntryToBeUpdated={setEntryToBeUpdated} setShowUpdateEntryModal={setShowUpdateEntryModal} setEntryToBeDeleted={setEntryToBeDeleted} entry={entry}/>
      </div>
      {/* middle  */}
      <div>
        <h2 className="line-clamp-1 text-lg font-semibold ">
          {title}
        </h2>
        <p className="line-clamp-2 text-sm font-normal text-muted">
          {description}
        </p>
      </div>
      {/* bottom */}
      <hr  className="text-muted"/>
      <div className="flex justify-between">
       <p className="text-xs font-normal text-muted flex gap-1">
        <Clock size={15}/>Updated At:{lastVisitedAt?lastVisitedAt:"Not visited yet"}
       </p>
        <button
          type="button"
          aria-label={fav ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={fav}
          disabled={isUpdatingFavorite}
          onClick={handleFavoriteToggle}
          className="disabled:cursor-wait hover:cursor-pointer hover:scale-105 hover:bg-primary/30 rounded-full"
        >
          <Star size={15} className={fav ? "text-primary fill-primary" : ""} />
        </button>
      </div>
      {favoriteError && (
        <p role="alert" className="text-sm text-red-500">
          {favoriteError}
        </p>
      )}
    </div>
  )
}

export default EntryCard
