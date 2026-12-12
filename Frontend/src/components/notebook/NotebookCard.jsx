import logo from "../../assets/notebook.svg";
import Options from "./Options";
import { useNavigate } from "react-router-dom";
const NotebookCard = ({title,description,createdAt,lastVisitedAt,totalEntries,_id,setEditingNotebook,setDeletingNotebook}) => {
    const navigate=useNavigate();
  const handleClick=()=>{
        
        navigate(`${_id}/entries`,)
  }
  return (

    <div 
        onClick={handleClick}
        className="group relative flex min-h-48 w-full cursor-pointer flex-col gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary hover:ring-1 hover:ring-primary"
        id={_id}
    >
        {/* options */}
        <div className="absolute right-2 top-2 rounded-full">
            <Options notebook={{title,description,createdAt,lastVisitedAt,totalEntries,_id}} setEditingNotebook={setEditingNotebook} setDeletingNotebook={setDeletingNotebook}/>
        </div>

        {/* logo title and description */}
        <div className="flex min-w-0 items-start gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface p-2">
                <img src={logo} alt="Notebook" className="h-full w-full object-contain" />
            </div>
            <div className="min-w-0 flex-1 pr-7">
            {/* title */}
                <h2 className="line-clamp-2 break-words text-base font-semibold leading-6 text-text" title={title}>
                 {title}
                 </h2>
                <p className="mt-1 line-clamp-2 min-h-10 break-words text-sm leading-5 text-muted" title={description}>
                    {description}
                </p>
            </div>
        </div>
        {/* date and total entries */}
        <dl className="mt-auto grid grid-cols-2 gap-x-3 gap-y-2 border-t border-border pt-3 text-xs">
            <div className="min-w-0">
                <dt className="mb-1 text-muted">Created</dt>
                <dd className="truncate text-text" title={new Date(createdAt).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true
                })}>
                    {new Date(createdAt).toLocaleString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true
                    })}
                </dd>
            </div>
            <div className="min-w-0">
                <dt className="mb-1 text-muted">Last visited</dt>
                <dd className="truncate text-text">
                    {lastVisitedAt
                        ? new Date(lastVisitedAt).toLocaleString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true
            })
            : "Not visited yet"}
                </dd>
            </div>
            <div className="col-span-2 flex items-center justify-between border-t border-border pt-2">
                <dt className="text-muted">Entries</dt>
                <dd className="rounded-full bg-primary/10 px-2.5 py-1 font-medium text-primary">{totalEntries}</dd>
            </div>
        </dl>
    </div>
  )
}

export default NotebookCard
