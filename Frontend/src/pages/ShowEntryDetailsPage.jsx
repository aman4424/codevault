import { Plus,ArrowLeft,ChevronRight,Pencil,Trash,Star,X } from "lucide-react"
import { useState,useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEntry } from "../services/entryApi";
import Loading from "./Loading";
import TagList from "../components/entry/showEntry/TagList";
import TagField from "../components/entry/common/TagField";
import ShowResourceMetadata from "../components/entry/showEntry/ShowResourceMetadata";
import ShowProblemMetadata from "../components/entry/showEntry/ShowProblemMetadata";
import ProblemLearningNotes from "../components/entry/showEntry/ProblemLearningNotes";
import MarkdownContentViewer from "../components/entry/showEntry/MarkdownContentViewer";
import Footer from "../components/entry/showEntry/Footer";
import ReviewItemsSection from "../components/entry/showEntry/ReviewItemsSection";
import UpdateEntryModal from "../components/entry/updateEntry/UpdateEntryModal";
import DeleteEntryModal from "../components/entry/deleteEntry/DeleteEntryModal";
import { updateFavorite } from "../services/entryApi";

const ShowEntryDetailsPage = () => {

  const [dummyEntryQueryParamsForUpdate, setDummyEntryQueryParamsForUpdate] = useState({});
  const [dummyEntryQueryParamsForDelete , setDummyEntryQueryParamsForDelete ] = useState({});
  const [dummyEntryToBeDeleted, setDummyEntryToBeDeleted] = useState({})
  const [isLoading, setIsLoading] = useState(true);
  const { notebookID, entryID } = useParams();
  const [errors, setErrors] = useState("");
  const [entry, setEntry] = useState(null);
  const [showTags, setShowTags] = useState(false );
  const [isProblem , setIsProblem ] = useState(false);
  const [isResource , setIsResource ] = useState(false);
  const [showUpdateEntryModal , setShowUpdateEntryModal ] = useState(false);
  const [showDeleteEntryModal, setshowDeleteEntryModal] = useState(false)
  const [isUpdatingFavorite, setIsUpdatingFavorite] = useState(false)
  const [fav, setFav] = useState(false)

  const navigate=useNavigate();
  useEffect(() => {
    let isCurrentRequest = true;

    const fetchEntry = async () => {
      setIsLoading(true);
      setErrors("");

      try {
        const response = await getEntry(notebookID, entryID);
        if (isCurrentRequest) {
          setEntry(response.data.entry);
          setIsProblem(response.data.entry.kind==='problem');
          setIsResource(response.data.entry.kind==='resource');
          setFav(response.data.entry.isFavorite)
          // console.log(response)
        }
      } catch (error) {
        if (isCurrentRequest) {
          setErrors(error.response?.data?.message || "Could not fetch the entry.");
        }
      } finally {
        if (isCurrentRequest) {
          setIsLoading(false);
        }
      }
    };

    fetchEntry();
    return () => {
      isCurrentRequest = false;
    };
  }, [notebookID, entryID,dummyEntryQueryParamsForUpdate]);


     const renderTagChips=(tagValue)=>{

      return (
          <div className="rounded-full px-3 bg-gray-600/50 relative h-6 flex items-center max-w-20" key={tagValue._id}>
            <p className="text-sm line-clamp-1">{tagValue.name}</p>
          </div>
      )
    }
  
    useEffect(() => {
      const f=()=>{
        if(!isLoading){
          navigate(`/notebooks/${entry.notebook._id}/entries`);
        }
      }
      f();
    }, [dummyEntryQueryParamsForDelete])
    
    

      const handleFavoriteToggle = async (e) => {
        e.preventDefault()
        e.stopPropagation()
        if (isUpdatingFavorite) return
    
        const previousFavorite = fav
        const nextFavorite = !previousFavorite
        setFav(nextFavorite)
        
        setIsUpdatingFavorite(true)
    
        try {
          const response = await updateFavorite(notebookID, entry._id, {
            isFavorite: nextFavorite,
          })
          setFav(response.data.entry.isFavorite)
        } catch (error) {
          setFav(previousFavorite)
          
        } finally {
          setIsUpdatingFavorite(false)
        }
      }
   
    
  return (
    <div className="h-full w-full bg-background p-1">
      {showUpdateEntryModal&&
        <UpdateEntryModal setShow={setShowUpdateEntryModal} entry={entry} setEntryQueryParams={setDummyEntryQueryParamsForUpdate}/>
      }
      {
        showDeleteEntryModal&&
        <DeleteEntryModal setShow={setshowDeleteEntryModal} entry={entry} setEntryToBeDeleted={setDummyEntryToBeDeleted} setEntryQueryParams={setDummyEntryQueryParamsForDelete}/>
      }
      {showTags&& <TagList setShow={setShowTags} entry={entry}/>}
      <div className="min-h-[15rem]">
        {isLoading ? (
          <Loading className="min-h-[15rem]" />
        ) : errors ? (
          <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-red-400">
            {errors}
          </p>
        ) : !entry ? (
          <p role="alert">Entry could not be found.</p>
        ) : (
          <div className="h-auto w-full rounded-2xl">
            {/* header ,entry update ,delete and favorite */}
            <header className="rounded-t-2xl bg-card">
              <div className="flex min-w-0 items-center gap-3 border-b border-border p-3">
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <button type="button" 
                            onClick={(e)=>{
                              e.preventDefault();
                              navigate(`/notebooks/${entry.notebook._id}/entries`)
                            }}
                            className="shrink-0"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <h2 className="flex min-w-0 items-center overflow-hidden text-sm text-muted">
                    <span className="min-w-0 truncate">{entry.notebook.title}</span>
                   
                    <ChevronRight className="shrink-0" size={18} />
                    <span className="min-w-0 truncate text-sm font-semibold text-text">
                      {entry.title}
                    </span>
                  </h2>
                </div>
                <div className="ml-auto flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    aria-label="Edit entry"
                    className="rounded-full p-1.5 transition-colors hover:bg-primary/10"
                    onClick={() => setShowUpdateEntryModal(true)}
                  >
                    <Pencil className="size-5 stroke-2 text-muted" />
                  </button>
                  <button
                    type="button"
                    aria-label="Delete entry"
                    className="rounded-full p-1.5 transition-colors hover:bg-primary/10"
                    onClick={() => setshowDeleteEntryModal(true)}
                  >
                    <Trash className="size-5 stroke-2 text-muted" />
                  </button>
                  <button
                    type="button"
                    aria-label={fav ? "Remove from favorites" : "Add to favorites"}
                    aria-pressed={fav}
                    className="rounded-full p-1.5 transition-colors hover:bg-primary/10"
                    onClick={handleFavoriteToggle}
                  >
                    <Star className={`size-5 stroke-2 transition-colors ${isUpdatingFavorite ? "animate-spin cursor-wait" : ""} ${fav ? "text-primary" : "text-muted"}`} />
                  </button>
                </div>
              </div>
            </header>
            {/* entry meta data */}
            <section className="flex flex-col gap-4 bg-surface p-3">
              {/*  kind and updated*/}
              <div className="flex justify-between">
                
                <div className={`${entry.kind === "note" ? "bg-blue-500/10 text-blue-500" : entry.kind === "problem" ? "bg-red-500/10 text-red-500" : "bg-green-500/10 text-green-500"} flex items-center rounded-full px-1 text-xs`}>
                  {entry.kind.toUpperCase()}
                </div>
                <h3 className="text-sm text-muted">
                  Updated {new Date(entry.updatedAt).toLocaleDateString()}
                </h3>
              </div>
              {/* title,description and tags along with problem/resource metadata */}
              <div className="flex flex-col gap-2">
                <h1 className="text-2xl font-semibold">{entry.title}</h1>
                <h2 className="line-clamp-1 text-sm text-muted">
                  {entry.description}
                </h2>
                <div className="flex gap-2 flex-wrap">
                    {entry.tags.slice(0,3).map(renderTagChips)}

                  {entry.tags.length-3>0&&  <button onClick={
                    (e)=>{
                      e.stopPropagation;
                      setShowTags(true)
                    }
                  } >
                    <div title='show all tags' className="rounded-full hover:bg-primary/40 hover:cursor-pointer px-3 bg-primary/20 relative h-6 flex items-center max-w-20">
                      <p className="font-semibold text-sm line-clamp-1 flex items-center"><Plus size={14}/>{entry.tags.length-3}</p>
                    </div>
                  </button>}
                </div>

                 {/* Problem MetaData conditional rendering  */}
               {
                isProblem&&<ShowProblemMetadata entry={entry}/>
              }
              {/* Resource metadata conditional rendering  */}
                {
                  isResource&&<ShowResourceMetadata entry={entry}/>
                }
              </div>
              
            </section>

            {/* Content area */}
            <section>
              {/* conditional rendering=>problem learning notes */}
              {isProblem&&
                <ProblemLearningNotes details={entry.problemDetails}/>
              }
              <MarkdownContentViewer entry={entry}/>
            </section>

            <ReviewItemsSection />
            
            {/* Footer */}
              <Footer entry={entry}/>
          </div>
        )}
      </div>
    </div>
  )
}

export default ShowEntryDetailsPage

