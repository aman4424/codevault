import { useEffect, useState } from "react";
import { Search, X,ChevronDown,FolderClosedIcon,FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getSearch } from "../../services/searchApi";
const GlobalSearchBarModal = ({ setShow}) => {
const navigate=useNavigate();
const mapper={
   "Notebooks":"notebookPage",
   "Entries":"entryPage",
   "Tags":"tagPage"
}  
const tabs=['Notebooks','Entries','Tags','Revision Items']
const [activeTab, setActiveTab] = useState('Notebooks');
const [searchValue , setSearchValue ] = useState({
  search:"",notebookPage:"1",entryPage:"1",tagPage:"1"
});
const [searchResult , setSearchResult ] = useState({})
const [isLoading, setIsLoading] = useState("")
const [loadMore , setLoadMore ] = useState(false)
const searchFields={
        Notebooks:[
            "title","description"
        ],
        Entries:[
            "title","description","content","problemDetails.platform",
            "problemDetails.externalProblemId","problemDetails.difficulty",
            "problemDetails.solutionLanguage","problemDetails.trigger",
            "problemDetails.mistake","problemDetails.keyInsight",
            "problemDetails.pattern","problemDetails.revisionNote",
            "resourceDetails.platform","resourceDetails.resourceType"
        ],
        Tags:[
            "name","normalizedName"
        ]
    }
const findMatching = (obj) => {
		for(const field of searchFields[activeTab]){
      if(typeof obj[field]!=='string' || obj[field]==null)continue;
        const idx=obj[field].indexOf(searchValue.search);
        if(idx===-1)continue;
        // return "..."+obj[field].substring(Math.max(0,idx-20),Math.min(obj[field].length-1,idx+30))+"...";
        return (
      <span>
        ...
        {obj[field].substring(Math.max(0, idx - 20), idx)}
        <span className="text-primary bg-[var(--secondary)] font-semibold">
          {obj[field].substring(idx, idx + searchValue.search.length)}
        </span>
        {obj[field].substring(idx + searchValue.search.length, idx + searchValue.search.length + 30)}
        ...
      </span>
    );
        
    }
	};

useEffect(() => {
  if (!searchValue.search.trim()){setSearchResult({}); return;}

  const timeout = setTimeout(async () => {
    try {
      if(!loadMore) setSearchResult({})
      if(loadMore) setIsLoading(true)  
      const response = await getSearch(searchValue);
      console.log(response.data)
      setSearchResult((prev)=>({
          ...prev,
          notebooks: activeTab==="Notebooks"|| loadMore==false?[...(prev.notebooks ?? []), ...(response.data?.notebooks ?? [])]:prev.notebooks??[],
         entries: activeTab==="Entries" || loadMore==false?[...(prev.entries ?? []), ...(response.data?.entries ?? [])]:(prev.entries??[]),
          tags:activeTab==="Tags" || loadMore==false? [...(prev.tags ?? []), ...(response.data?.tags ?? [])]:prev.tags??[],
          notebooksPagination:activeTab==="Notebooks"|| loadMore==false? response.data.notebooksPagination:prev.notebooksPagination,
          entriesPagination:activeTab==="Entries"||loadMore===false?response.data.entriesPagination:prev.entriesPagination,
          tagsPagination:activeTab==="Tags" || loadMore==false?response.data.tagsPagination:prev.tagsPagination,
          
      }));
      setLoadMore(false)
      setIsLoading(false)
    } catch (error) {
      console.log(error);
    }
  }, loadMore?0:250);

  return () => clearTimeout(timeout);
}, [searchValue]);
  return (
    <div
      className="
        fixed inset-0 z-300
        flex items-end justify-center p-3
        bg-black/60 backdrop-blur-sm
       sm:absolute sm:inset-0 sm:flex sm:items-center sm:justify-center
      "
      onClick={(e) => {
        e.stopPropagation();
        setShow(false);
      }}
    >
      <div
        className="
          max-h-[90vh] w-full max-w-[760px]
          overflow-y-auto
          rounded-2xl border border-border
          bg-card shadow-2xl
        "
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        {/* search bar modal */}
       <section className="flex flex-col p-4  ">
          <div className="focus-within:ring focus-within:ring-primary flex bg-surface  items-center  rounded border-border  border">
            <Search 
            
            className="text"/>
            <input type="text"
            value={searchValue.search} 
            onChange={(e)=>setSearchValue((prev)=>({...prev,search:e.target.value}))}
            placeholder="Search notebooks,entries,tags or revision items"
            className=" px-2 h-8 outline-0 w-full"/>
            <button onClick={(e)=>{e.stopPropagation();setShow(false)}} className="hover:cursor-pointer">
                <X className="text-muted" />
            </button>
            
          </div>
          <hr className="mt-4 border border-border"/>
          <div className="flex justify-between items-center">
              <ul className="flex gap-4 mt-2">
                {tabs.map((tab)=>
                <li 
                  key={tab}
                className={`
                  text-muted px-1 hover:cursor-pointer hover:bg-primary/10
                  ${tab===activeTab?"bg-primary/20 border border-primary/30  rounded  text-primary":""}
                  `}
                  onClick={(e)=>{
                    e.preventDefault();
                    setActiveTab(tab);
                  }}
     
                >
                  {tab}
                  </li>
                )}
              </ul>
              <p className="text-muted text-sm">{searchResult[activeTab.toLowerCase()]?.length||0} results</p>
          </div>
          {/* search results */}
          {
            searchResult&&<>
              <hr className="mt-3 border border-border "/>
              <div className="flex flex-col gap-3 mt-3 overflow-auto">
                  {searchResult[activeTab.toLowerCase()]?.map((r) => {
                      
                return <div className="flex hover:bg-primary/30 hover:cursor-pointer gap-2 items-center bg-primary/20 rounded p-2 border border-border "
                            onClick={(e)=>{
                              e.preventDefault();
                              if(activeTab==="Notebooks"){
                                navigate(`/notebooks/${r?._id}/entries`);
                                setShow(false)
                              }
                              else if(activeTab==="Entries"){
                                navigate(`/notebooks/${r.notebook._id}/entries/${r._id}`);
                                setShow(false)
                              }
                            }}
                >   
                    {activeTab==='Notebooks'?<FolderClosedIcon className="text-primary  size-6"/>:activeTab.toLowerCase()==='entries'?<FileText className="text-primary size-5"/>:<></>}
                    <div className="flex min-w-0 flex-1 flex-col"><p className="sm">{r?.title||r?.name}</p>
                                    <p className="text-xs text-muted">{activeTab==='Entries'?<><span className="inline-block max-w-full truncate align-bottom text-text">{r.notebook.title}</span><span className="text-text">{">"}</span></>:<></>} {findMatching(r)}</p>
                      </div>
                    
                </div>
              })}
              </div>
               {searchResult[`${activeTab.toLowerCase()}`+`Pagination`]?.page<searchResult[`${activeTab.toLowerCase()}`+`Pagination`]?.totalPages?
                <button onClick={(e)=>{
            e.preventDefault();
            e.stopPropagation();
            setLoadMore(true);
            setSearchValue((prev)=>({
              ...prev,
              [mapper[activeTab]]:String(Number(prev[mapper[activeTab]])+1)

            }))
          }}>
             <div className=" hover:cursor-pointer flex items-center justify-center text-primary">
              {isLoading?<div className="size-6 mt-2 border border-border border-t-primary rounded-full animate-spin "></div>: <><ChevronDown className="size-4"/> <p>Load more {activeTab}</p></>}
            </div>
          </button>
               :<></>}
            </>
          }
       </section>
      </div>
    </div>
  );
};

export default GlobalSearchBarModal;


