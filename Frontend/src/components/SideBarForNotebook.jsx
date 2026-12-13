import { ChevronDown, ChevronUp,Clock, FolderClosed,Brain, House, Notebook, NotepadText, } from "lucide-react"
import { useState,useEffect } from "react"
import { getNotebooks } from "../services/notebookApi";
import { NavLink } from "react-router-dom";
const SideBarForNotebook = () => {
  const [showNotebooks, setShowNotebooks] = useState(false);
  const [notebooks, setNotebooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false)
  const [errors , setErrors ] = useState("")
  const [totalPages, setTotalPages] = useState()
  const [curPage , setCurPage ] = useState(1)
  const [showLoadMorePages , setShowLoadMorePages ] = useState(true)
  const [notebookQueryParams, setNotebookQueryParams] = useState({
    page:1,
    limit:6,
    order:"desc",
    sortBy:"lastVisitedAt",
    search:""

  })
  useEffect(() => {
    const func=async()=>{
      try {
        setErrors("");
        setIsLoading(true)
        const response=await getNotebooks(notebookQueryParams);
        setNotebooks((prev)=>[...prev,...response.data.notebooks]);
        setTotalPages(response.data.pagination.totalPages);
        setCurPage(response.data.pagination.page)
        console.log(response)
        if(response.data.pagination.totalPages===response.data.pagination.page)setShowLoadMorePages(false)
        
      } catch (error) {
         setErrors(error.message)
      }
      finally{
        setIsLoading(false);
      }
      
    }
    func();
  }, [notebookQueryParams])
  
  
  return (
    <div className='px-4 py-1  '>
      <div className="px-5 bg-card p-1 shrink-0 flex w-full gap-5 items-center rounded">
        <div className="p-1  rounded"><House className="text-primary rounded" /></div>
        
         <p className="text-xl min-w-0  break-words"> OverView </p>
      </div>

      <hr className="border-border my-5"/>

      <div className="">
        <div className="flex gap-2 items-center">
          {showNotebooks?<ChevronDown  className="text-muted size-5" onClick={(e)=>{e.stopPropagation();
            setShowNotebooks(!showNotebooks)
          }}/>
          :
          <ChevronUp  className="text-muted size-5" onClick={(e)=>{e.stopPropagation();
            setShowNotebooks(!showNotebooks)
          }}
          />} <Notebook className="text-primary"/>

           <p>All Notebooks</p>
        </div>
        <div hidden={notebooks.length===0||showNotebooks} className="mt-4 ml-6 bg-background  flex flex-col overflow-auto gap-2 p-1 rounded border h-40 border-border">
          { 
          notebooks.map((notebook)=>{
                        return <NavLink
                      to={`/notebooks/${notebook._id}/entries`}
                      className={({ isActive }) =>
                        `flex items-center gap-2 px-3 py-2 rounded-lg transition-colors
                        ${
                          isActive
                            ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                            : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
                        }`
              }
            >
                <FolderClosed size={16} />
                <span>{notebook.title}</span>
        </NavLink>

                      
            }) 
          }

          <button onClick={(e)=>{
            e.preventDefault();
            e.stopPropagation();
            setNotebookQueryParams((prev)=>({...prev,
              page:curPage+1
            }))
          }}>
            <div hidden={!showLoadMorePages} className="flex items-center justify-center text-primary">
              {isLoading?<div className="size-4 border border-border border-t-primary rounded-full animate-spin "></div>: <><ChevronDown className="size-4"/> <p>Load more notebooks</p></>}
            </div>
          </button>
        </div>
      </div>   
     
      <hr className="border-border  my-5"/>
      <div className="flex items-center px-5 gap-3"> <Brain className="text-primary si"/> Revision</div>
  
      <hr className="border-border  my-5"/>
      <div className="flex items-center px-5 gap-3"> <Clock className="text-primary si"/> Review Items</div>
    </div>
  )
}

export default SideBarForNotebook
