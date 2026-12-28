import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getEntries } from "../services/entryApi";
import EntryCard from "../components/entry/showEntry/EntryCard";
import Loading from "./Loading";
import EntriesOptions from "../components/entry/showEntry/EntriesToolbar";
import EntriesFilter from "../components/entry/showEntry/EntriesFilter";
import EntryPagination from "../components/entry/showEntry/EntryPagination";
import { Notebook } from "lucide-react";
import CreateButton from "../components/entry/common/CreateButton";
import CreateEntryModal from "../components/entry/createEntry/CreateEntryModal";
import DeleteEntryModal from "../components/entry/deleteEntry/DeleteEntryModal";
import UpdateEntryModal from "../components/entry/updateEntry/UpdateEntryModal";
const EntryPage=()=>{
  const [showOverLay, setShowOverLay] = useState(false);
  const [totalPages, setTotalPages] = useState(null)
  const [entries, setEntries] = useState([])
  const [errors, setErrors] = useState("")
  const [loading, setLoading] = useState(true)
  const [notebookName, setNotebookName] = useState("")
  const [showCreateEntryModal, setShowCreateEntryModal] = useState(false)
  const [entryQueryParams, setEntryQueryParams] = useState({
    search:"",
    sortBy:"lastVisitedAt",
    order:"desc",
    page:"1",
    limit:"10"
  })
  // to get Entries on  query param change
  const {notebookID}=useParams();
  useEffect(() => {
    let isCurrentRequest=true;
    setLoading(true);
    const fetchEntries=async()=>{
        
        try {
        const response= await getEntries(notebookID,entryQueryParams);
        if(!isCurrentRequest)return;
        setEntries(response.data.entries);
        setTotalPages(response.data.pagination.totalPages)
        setNotebookName(response.data.title) 
        // console.log(response.data.entries)
      } catch (error) {
        if(isCurrentRequest)setErrors(error.message);
        console.log(error.message);
        
      }
      finally{
          if(isCurrentRequest)setLoading(false);
      }
    }
    fetchEntries();
    
    return ()=>{
      isCurrentRequest=false;
    }
  }, [notebookID, entryQueryParams])


  // state to store the object of entry to be deleted
  const [entryToBeDeleted, setEntryToBeDeleted] = useState({})
  const [showDeleteEntryModal , setShowDeleteEntryModal ] = useState(false)
 
  // update entry states
  const [entryToBeUpdated, setEntryToBeUpdated] = useState({})
  const [showUpdateEntryModal , setShowUpdateEntryModal ] = useState(false)

 
  
  return (
    <div className={`relative h-full`}>
      {
        showCreateEntryModal&&
          <CreateEntryModal
            setShow={setShowCreateEntryModal}
            setEntryQueryParams={setEntryQueryParams}
          />
      }
      {
        showDeleteEntryModal&&<DeleteEntryModal 
        entry={entryToBeDeleted} 
        setShow={setShowDeleteEntryModal}
        setEntryToBeDeleted={setEntryToBeDeleted}
        setEntryQueryParams={setEntryQueryParams}
        />
      }
      {
        showUpdateEntryModal&&<UpdateEntryModal 
        entry={entryToBeUpdated} 
        setShow={setShowUpdateEntryModal}
        setEntryToBeUpdated={setEntryToBeUpdated}
        setEntryQueryParams={setEntryQueryParams}
        />
      }
      <div className="sticky py-3 bg-card flex justify-between px-4 left-0 top-0 z-1 ">
        <div className="text-base flex gap-2 items-center " title={notebookName}> 
          <Notebook className="text-muted"  />
          <p className="line-clamp-1">{notebookName}</p>
          
        </div>
        <div className="flex gap-2">
          <EntriesFilter setEntryQueryParams={setEntryQueryParams}/>
          <EntriesOptions setEntryQueryParams={setEntryQueryParams}/>
           <CreateButton setShow={setShowCreateEntryModal} buttonText="new Entry"/>
        </div>
      </div>
       

    <div className="relative min-h-[15rem]">
      {loading&&<Loading/>}
      {errors&&<p>
         The Notebook could not be fetched :(
        </p>}
      { showOverLay&&(
        <div className="absolute inset-0 z-10 bg-surface/70">
          
        </div>
      )}
      <div className="
        grid
        grid-cols-[repeat(auto-fit,minmax(300px,1fr))]
        gap-6
        w-full
        p-4
      ">
        {
          entries.map(entry=>
            <EntryCard page={entryQueryParams.page} kind={entry.kind} setEntryToBeDeleted={setEntryToBeDeleted}setDelete={setShowDeleteEntryModal} isFavorite={entry.isFavorite} notebookID={notebookID} title={entry.title} description={entry.description} lastVisitedAt={entry.lastVisitedAt} _id={entry._id} key={entry._id} entry={entry} setEntryToBeUpdated={setEntryToBeUpdated} setShowUpdateEntryModal={setShowUpdateEntryModal}/>
          )
          
        }
        <div>
          

          
        </div>
      </div>

      
    </div>
    <EntryPagination
           totalPages={totalPages}
          currentPage={entryQueryParams.page}
          setEntryQueryParams={setEntryQueryParams}
          />

    </div>
  )
}


export default EntryPage
