import { ListSortDescending } from 'lucide-react';
import { useState } from 'react';

const NotebookToolbar = ({queryParams,setQueryParams}) => {
    const [showSortingModal, setShowSortingModal] = useState(false);
    const [name, setName] = useState("Recently visited");
    const handleChange=(value)=>{
        if(value=='Recently visited'){
            setName('Recently visited');
            setQueryParams(queryParams=>({
                ...queryParams,
                sortBy:'lastVisitedAt',
                order:"desc",
                page:1
            }))
        }
        else if(value=='Recently created'){
            setName('Recently created');
            setQueryParams(queryParams=>({
                ...queryParams,
                sortBy:'createdAt',
                order:"desc",
                page:1
            }))
        }
        else if(value=='Recently updated'){
            setName('Recently updated');
            setQueryParams(queryParams=>({
                ...queryParams,
                sortBy:'updatedAt',
                order:"desc",
                page:1
            }))
        }
        else if(value=='Oldest first'){
            setName('Oldest first');
            setQueryParams(queryParams=>({
                ...queryParams,
                sortBy:'createdAt',
                order:"asc",
                page:1
            }))
        }
        else if(value=='Name: Z to A'){
            setName('Name: Z to A');
            setQueryParams(queryParams=>({
                ...queryParams,
                sortBy:'title',
                order:"desc",
                page:1
            }))
        }
        else if(value=='Name: A to Z'){
            setName('Name: A to Z');
            setQueryParams(queryParams=>({
                ...queryParams,
                sortBy:'title',
                order:"asc",
                page:1
            }))
        }
    }
  return (
    <div>
        <button className="relative inline-flex min-h-9 items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-text transition-colors hover:border-primary hover:bg-card"
            onClick={()=>setShowSortingModal(prev=>!prev)}
        >
        <ListSortDescending className="size-4 shrink-0 text-muted"/>
        <span className="max-sm:hidden">{name}</span>
        {
           showSortingModal&&
            <div className="absolute right-0 top-full z-30 mt-2 w-44 overflow-hidden rounded-lg border border-border bg-surface shadow-lg">
                <ul className="py-1">
                    <li onClick={()=>{handleChange('Recently visited')}} className="cursor-pointer border-b border-border px-3 py-2 text-left text-sm text-text hover:bg-primary/10 hover:text-primary">Recently visited</li>
                    {/* <hr  /> */}
                    <li onClick={()=>{handleChange('Recently created')}} className="cursor-pointer border-b border-border px-3 py-2 text-left text-sm text-text hover:bg-primary/10 hover:text-primary" >Recently created</li>
                    {/* <hr /> */}
                    <li onClick={()=>{handleChange('Recently updated')}} className="cursor-pointer border-b border-border px-3 py-2 text-left text-sm text-text hover:bg-primary/10 hover:text-primary">Recently updated</li>
                    {/* <hr /> */}
                    <li onClick={()=>{handleChange('Oldest first')}} className="cursor-pointer border-b border-border px-3 py-2 text-left text-sm text-text hover:bg-primary/10 hover:text-primary">Oldest first</li>
                    {/* <hr /> */}
                    <li onClick={()=>{handleChange('Name: A to Z')}} className="cursor-pointer border-b border-border px-3 py-2 text-left text-sm text-text hover:bg-primary/10 hover:text-primary">Name: A to Z</li>
                    {/* <hr /> */}
                    <li onClick={()=>{handleChange('Name: Z to A')}} className="cursor-pointer px-3 py-2 text-left text-sm text-text hover:bg-primary/10 hover:text-primary">Name: Z to A</li>
                    
                </ul>
            </div>
        }
    </button>
    </div>
  )
}

export default NotebookToolbar
