import { Search } from "lucide-react"
import { useState,useEffect, useRef } from "react";
import GlobalSearchBarModal from "./GlobalSearchBarModal";


const GlobalSearchBar = () => {

    const [showModal , setShowModal ] = useState(false)


    const searchRef = useRef(null);
    useEffect(() => {
    const handleKeyDown = (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setShowModal(true);
        searchRef.current?.focus();
        }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
        window.removeEventListener("keydown", handleKeyDown);
    };
    }, []);

  return (
    <div  onClick={(e)=>{e.preventDefault();
                          setShowModal(true);
    }} 
    
    className="flex min-w-0 items-center focus-within:ring focus-within:ring-primary max-sm:w-30 gap-1 rounded-xl border border-border bg-surface px-3 py-1 max-sm:rounded-full">
      <p className="flex shrink-0 text-nowrap rounded border border-border bg-card px-1 text-sm">Ctrl K</p>
      <input
        ref={searchRef}
        type="text"
        className="w-70 min-w-0 shrink truncate outline-0"
        placeholder="Search notebooks,entries,revision items and tags"
        title="Search notebooks,entries,revision items and tags"
      />
      <Search className="shrink-0 text-text text-sm" />
      {showModal && <GlobalSearchBarModal setShow={setShowModal} />}
    </div>
  )
}

export default GlobalSearchBar
