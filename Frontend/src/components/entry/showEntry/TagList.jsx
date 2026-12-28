import { ChevronRight } from "lucide-react";

const TagList = ({setShow,entry}) => {
   const renderTagChips=(tagValue)=>{

      return (
          <div className="rounded-full px-3 bg-gray-600/50 relative h-7 flex items-center  max-w-20 " key={tagValue._id}>
                  
                      <p className=" font-semibold text-sm line-clamp-1">{tagValue.name}</p>
          </div>
      )
    }
  return (
      <div
      className="
        fixed inset-0 z-[200]
        flex  items-end justify-center p-3
        bg-black/60 backdrop-blur-sm
        sm:absolute sm:inset-0 sm:flex sm:items-center sm:justify-center
      "
      onClick={() => {
        setShow(false);
      }}
    >
      <div
        className="
          max-h-[90vh] w-full max-w-[760px]
          overflow-y-auto
          rounded-2xl border border-border
          bg-card shadow-2xl p-3
        "
        
      >
        {/* content */}
        <div className="flex flex-col gap-2 ">
            <h1 className="text-text text-sm flex items-center font-semibold">
              {entry.notebook.title} <ChevronRight size={18} />{entry.title} <ChevronRight size={18}/> Tags
            </h1>
            <hr  className="text-muted "/>
            <div className="flex gap-2 flex-wrap">
              {
                entry.tags.map(renderTagChips)
              }
            </div>

        </div>
            
        
    </div>
    </div>
  )
}

export default TagList
