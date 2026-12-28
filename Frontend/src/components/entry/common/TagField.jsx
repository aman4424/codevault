import { useState,useEffect } from "react"
import { X } from "lucide-react"
import { Search } from "lucide-react"
import { getTags,createTag } from "../../../services/tagApi"


const TagField = ({formData,setFormData}) => {
    const [crudMessage, setCrudMessage] = useState(null)
     const [tagQueryParam, setTagQueryParam] = useState({
        search:""
    })
    const [tags, setTags] = useState([])

    useEffect(() => {
        if (!crudMessage) return

        const timer = setTimeout(() => setCrudMessage(null), 3000)
        return () => clearTimeout(timer)
    }, [crudMessage])

    const handleCreateTag = async (e) => {
        e.preventDefault()

        let createResponse
        try {
            createResponse = await createTag({name:tagQueryParam.search})
        } catch (error) {
            setCrudMessage({
                text: error.response?.data?.message || "Failed to create tag.",
                type: "error",
            })
            return
        }

        setCrudMessage({
            text: createResponse.data.message,
            type: "success",
        })

        try {
            const response = await getTags(tagQueryParam)
            setTags(response.data.tags)
        } catch (error) {
            console.error("Tag created but refreshing tags failed:", error)
            setCrudMessage({
                text: "Tag created, but refreshing tags failed.",
                type: "error",
            })
        }
    }

    const handleChange=(e)=>{
       const {value}=e.target;
       setTagQueryParam((prev)=>({
            ...prev,
            search:value
       }))
       
    }
    const handleKeyDownOnTagSearchInput=async(e)=>{
        if(e.key==='Enter'){
            e.preventDefault()
            const response=await getTags(tagQueryParam);
           setTags(response.data.tags);
        }
    }

    const handleSubmit=async(e)=>{
        e.preventDefault();
        const response=await getTags(tagQueryParam);
        setTags(response.data.tags);
        // console.log(response)
        // setFormData((prev)=>({
        //     ...prev,
        //     tags:response.data 
        // }))
    }

    useEffect(() => {
  const query = tagQueryParam.search.trim();

  if (!query) {
    setTags([]);
    return;
  }

  const timer = setTimeout(async () => {
    try {
      const response = await getTags({
        search: query,
        limit: 4,
      });

      setTags(response.data.tags);
    } catch (error) {
      console.error("Tag search failed:", error);
      setTags([]);
    }
  }, 300);

  return () => clearTimeout(timer);
}, [tagQueryParam.search]);


     

 


    const renderTagChips=(tagValue)=>{
    return (
        <div className="rounded-full px-3 bg-primary/50 relative  " key={tagValue._id}>
                <X className="absolute size-3 right-0 bg-primary hover:cursor-pointer rounded-full ring-border "
                    onClick={(e)=>{
                        e.stopPropagation()
                        let filteredTags = formData.tags.filter(value => value !== tagValue);
                        setFormData((prev)=>({
                            ...prev,
                            tags:filteredTags
                        }))
                    }}
                />
                    <p className=" font-semibold text-sm">{tagValue.name}</p>
        </div>
    )
  }


 

  

  return (
   <div className="flex flex-col gap-2">
        <div className="flex justify-between h-8 gap-3">
            <h2
                className="text-sm font-medium text-text"
                htmlFor=""
              >
                Tags:
              </h2>
              <div className="flex relative  items-center border  rounded-full">
                    <div hidden={!crudMessage}className= {`absolute bottom-10 right-0 line-clamp-1 px-2 py-1  rounded-2xl max-w-80 top  ${crudMessage&&crudMessage.type==='success'?"bg-green-700/80":'bg-red-700/80'}`}>
                        
                        {crudMessage && (
                            <p role="status" className={`px-2 py-1 text-sm text-`}>
                                {crudMessage.text}
                            </p>
                           )}
                      </div>
                     <input value={tagQueryParam.search} onChange={handleChange} onKeyDown={handleKeyDownOnTagSearchInput}  name='search' className=" h-full  rounded-l-full px-2 outline-0 " placeholder="search or create a tag">

                    </input>
                     <Search className="hover:cursor-pointer hover:bg-primary/30 p-1 size-full rounded-r-full " onClick={handleSubmit}  />

                      


{/* search results shower */}
                     <div hidden={tagQueryParam.search.length===0 && !crudMessage} className="absolute top-full max-h-40 z-50 rounded w-full bg-surface">
                           
                           <button
                           hidden={tags.length!=0||tagQueryParam.search.length==0}
                           className="bg-primary/30 w-full rounded-2xl hover:bg-primary/50 active:bg-primary line-clamp-2" title={tagQueryParam.search} onClick={handleCreateTag}>
                                Create Tag {">"} {tagQueryParam.search}
                            </button>
                            <h2 hidden={tags.length==0} className="px-2 font-semibold"> 
                                        Tags:
                            </h2>
                            <ul className="flex flex-col gap-1 p-1 ">
                                    
                                    { tags.map((t)=>{
                                        return <li key={t._id} className="flex items-center hover:cursor-pointer hover:bg-primary/50 active:bg-primary justify-center bg-primary/20 rounded text-muted "
                                            onClick={() => {
                                                setFormData((prev)=>({
                                            ...prev,
                                            tags: prev.tags.some((tag) => tag._id === t._id)
                                            ? prev.tags
                                            : [...prev.tags, t],
                                        }));
                                        }}
                                            >{t.name}</li>
                           })}
                            </ul>
                           
                     </div>
              </div>
             
        </div>
                
                  <div className="flex gap-2 bg-background p-2 border border-border min-h-10 ">
                    {formData.tags.map(renderTagChips)}
                  </div>
              </div>
  )
}

export default TagField
