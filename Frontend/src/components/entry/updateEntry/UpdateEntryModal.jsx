import { useState } from "react";
import { ChevronDown, ChevronUp,X,Plus,Star } from "lucide-react";
import { useParams } from "react-router-dom";
import { updateEntry } from "../../../services/entryApi";
import MarkdownEditor from "../common/MarkdownEditor";
import ProblemFieldsForCreateEntryModal from "../common/ProblemFieldsForCreateEntryModal";
import ResourceFieldForCreateEntryField from "../common/ResourceFieldForCreateEntryField";
import TagField from '../common/TagField'
import { useEffect } from "react";

const UpdateEntryModal = ({ setShow,entry,setEntryQueryParams }) => {
    // const f=()=>{console.log(entry)};
    // f();
  const [kindNotVisible, setKindNotVisible] = useState(true);
  const [kindOfEntry, setKindOfEntry] = useState(entry.kind);
  const [formData, setFormData] = useState({
    title: entry.title,
    description:entry?.description||"",
    kind: entry.kind||"",
    content: entry.content||"",
    contentFormat: "markdown",
    // problemDetails: {
    //   platform: "",
    //   problemUrl: "",
    //   externalProblemId: "",
    //   difficulty: "",
    //   rating: "",//no
    //   solvedAt: "",//date
    //   solutionLanguage: "",
    //   trigger: "",
    //   mistake: "",
    //   keyInsight: "",
    //   pattern: "",
    //   revisionNote: "",
    // },
    problemDetails:entry.problemDetails?entry.problemDetails:"",
    // resourceDetails:{
    //     url:"",
    //     platform:"",
    //     resourceType:""
    // },
    resourceDetails:entry.resourceDetails?entry.resourceDetails:"",
    tags:entry.tags||[],
    
    isFavorite:entry.isFavorite||false 

  });
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [content, setContent] = useState("");
  const { notebookID } = useParams();
 
  const submit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      let reqObj=formData;
      
      if(formData.kind==='note'){
        reqObj={...reqObj,
          problemDetails:undefined,
          resourceDetails:undefined
        }
      }
      else if(formData.kind==='problem'){
        const problemDetails={...reqObj.problemDetails};
        if(
          problemDetails.rating===''||
          problemDetails.rating===null||
          problemDetails.rating===undefined
        ){
          delete problemDetails.rating;
        }
        else{
          problemDetails.rating=Number(problemDetails.rating);
        }
        if(!problemDetails.solvedAt){
          delete problemDetails.solvedAt;
        }

        reqObj={...reqObj,
          problemDetails,
          resourceDetails:undefined
          
        }
      }
      else if(formData.kind==='resource'){
        reqObj={...reqObj,
          problemDetails:undefined,
          
        }
      }

      await updateEntry(notebookID,entry._id,
        reqObj
      );
      setEntryQueryParams((prev) => ({ ...prev }));
      setShow(false);
    } catch (error) {
      console.error("Failed to update entry", error);
      setErrorMessage(
        error.response?.data?.message || "Failed to update entry.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  useEffect(() => {
    setFormData(()=>({...formData,kind:kindOfEntry}))
  }, [kindOfEntry])
  
  
             
                
            
  

  return (
    <div
      className="
        fixed inset-0 z-[200]
        flex items-end justify-center p-3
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
          bg-card shadow-2xl
        "
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <div className="border-b border-border bg-surface/60 px-5 py-4 sm:px-6">
          <h2 className="text-xl font-semibold text-text">	Update entry</h2>
          <p className="mt-1 text-sm text-muted">
            Update your knowledge and keep your notes organized.
          </p>
        </div>

        <form onSubmit={submit} className="flex flex-col">
          <div className="flex flex-col gap-5 p-5 sm:p-6">
            {/* Entry Type */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-medium text-muted">Entry type</span>
              <div className="relative">
                <button
                  type="button"
                  className="
                    flex items-center gap-2 rounded-lg border border-border
                    bg-surface px-3 py-2 text-sm font-medium text-text
                    transition-colors hover:border-primary hover:bg-primary/10
                  "
                  onClick={() => {
                    setKindNotVisible(!kindNotVisible);
                  }}
                  aria-expanded={!kindNotVisible}
                >
                  {formData.kind?.toUpperCase()}
                  {kindNotVisible ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronUp size={16} />
                  )}
                </button>
                <div
                  className="
                    absolute left-0 top-full z-30 mt-1 min-w-full
                    overflow-hidden rounded-lg border border-border
                    bg-card py-1 shadow-xl
                  "
                  hidden={kindNotVisible}
                >
                  {[
                    ["note", "NOTE"],
                    ["resource", "RESOURCE"],
                    ["problem", "PROBLEM"],
                  ].map(([kind, label]) => (
                    <button
                      key={kind}
                      type="button"
                      className="
                        block w-full px-3 py-2 text-left text-sm text-text
                        transition-colors hover:bg-primary/10 hover:text-primary
                      "
                      onClick={() => {
                        setKindOfEntry(kind);
                        setKindNotVisible(true);
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Title */}
            <div className="flex flex-col gap-2">
              <label
                className="text-sm font-medium text-text"
                htmlFor="title"
              >
                Entry title <span className="text-error">*</span>
              </label>
              <input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="Give your entry a clear, descriptive title."
                className="
                  w-full rounded-xl border border-border bg-background
                  px-3 py-2.5 text-sm text-text
                  placeholder:text-muted
                  outline-none transition-colors
                  focus:border-primary focus:ring-4 focus:ring-primary/10
                "
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <label
                className="text-sm font-medium text-text"
                htmlFor="description"
              >
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Briefly describe what this entry contains and why it matters."
                rows={3}
                className="
                  w-full resize-y rounded-xl border border-border
                  bg-background p-3 text-sm text-text
                  placeholder:text-muted
                  outline-none transition-colors
                  focus:border-primary focus:ring-4 focus:ring-primary/10
                "
              />
            </div>

            {/* Content */}
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-text">Content</h3>
                  <p className="mt-0.5 text-xs text-muted">
                    Write and format your entry in Markdown.
                  </p>
                </div>
                <span
                  className="
                    inline-flex shrink-0 items-center gap-1.5 rounded-lg
                    border border-border bg-surface px-2.5 py-1.5
                    text-xs font-medium text-muted
                  "
                  title="Markdown is the current content format"
                >
                  Markdown <ChevronDown size={14} />
                </span>
              </div>
              <MarkdownEditor
                formData={formData}
                setFormData={setFormData}
              />
            </section>
{/* problem fields */}
            <ProblemFieldsForCreateEntryModal
              formData={formData}
              setFormData={setFormData}
            />
{/* resource fields */}
            <ResourceFieldForCreateEntryField 
                formData={formData}
                setFormData={setFormData}
            />
{/* tags,attachment,and favorite */}
            <section className="flex flex-col gap-4">
                <TagField formData={formData} setFormData={setFormData}/>
                <div className="flex flex-col gap-2">
                  <h2 className="font-semibold text-sm flex items-center gap-2">Attachments: <Plus title ="Feature coming soon..."className="bg-primary rounded-full size-5 hover:cursor-not-allowed"/></h2> 
                   <div className="h-10 border border-border  bg-background ">

                   </div>
                </div>

                <div className="flex gap-2 items-center">
                  <h2 className="font-semibold text-sm">
                    Favorite: 
                  </h2>
                  <Star className={`primary size-5 transition ${formData.isFavorite?"text-primary ":""}`} onClick={()=>{
                    setFormData((prev)=>({...prev,
                    isFavorite:!{...prev}.isFavorite
                  }))
                  }}/>
                </div>
            </section>
            {errorMessage && (
              <p
                role="alert"
                className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400"
              >
                {errorMessage}
              </p>
            )}
          </div>

          <div className="flex justify-end gap-3 border-t border-border bg-surface/40 px-5 py-4 sm:px-6">
            <button
              type="button"
              onClick={() => setShow(false)}
              className="
                rounded-lg border border-border px-4 py-2.5
                text-sm font-medium text-muted transition-colors
                hover:bg-card hover:text-text
              "
            >
              Cancel
            </button>
            <button
              type="submit"
              onClick={submit}
              disabled={isSubmitting}
              className="
                rounded-lg bg-primary px-5 py-2.5
                text-sm font-semibold text-white transition-colors
                hover:bg-primary-hover
                disabled:cursor-not-allowed disabled:opacity-50
              "
            >
              {isSubmitting ? "Updating..." : "Update entry"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateEntryModal;
