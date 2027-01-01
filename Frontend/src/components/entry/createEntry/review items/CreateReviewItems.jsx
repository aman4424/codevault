import { useState,useEffect } from "react"
import { X } from "lucide-react"
import CreateButton from "../../common/CreateButton"
import CreateReviewItemsModal from "./CreateReviewItemsModal"
const CreateReviewItems = ({setFormData}) => {
  const [showCreateReviewItemModal, setShowCreateReviewItemModal] = useState(false);
  const [reviewItems, setReviewItems] = useState([]);

  useEffect(() => {
    setFormData((prev)=>({
      ...prev,
      reviewItemData:reviewItems
    }))
 }, [reviewItems, setFormData])
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-text">Review items</h2>
          <p className="mt-0.5 text-xs text-muted">
            Add prompts to review this entry later.
          </p>
        </div>
        <CreateButton
          setShow={setShowCreateReviewItemModal}
          buttonText="New review item"
        />
      </div>

      {showCreateReviewItemModal && (
        <CreateReviewItemsModal
          setShow={setShowCreateReviewItemModal}
          setItem={setReviewItems}
          
        />
      )}
      {reviewItems.length > 0 && (
        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <h3 className="text-xs font-medium text-muted">
              Saved items
            </h3>
            <span className="text-xs text-muted">
              {reviewItems.length} {reviewItems.length === 1 ? "item" : "items"}
            </span>
          </div>
          <div className="max-h-48 space-y-2 overflow-y-auto rounded-xl border border-border bg-background p-2">
            {reviewItems.map((reviewItem,index) => (
              <article
                key={`${index}-${reviewItem.prompt}`}
                className="rounded-lg border border-border/80 bg-card p-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="min-w-0 flex-1 text-sm font-semibold leading-5 text-text">
                    {reviewItem.prompt}
                  </h3>
                  <button
                    type="button"
                    aria-label="Remove review item"
                    onClick={(e)=>{
                      e.preventDefault();
                      setReviewItems((prev)=>prev.filter((_,i)=>i!==index))
                    }}
                    className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-error"
                  >
                    <X size={15} />
                  </button>
                </div>
                <p className="mt-1.5 whitespace-pre-wrap text-sm leading-5 text-muted">
                  {reviewItem.ans}
                </p>
              </article>
            ))}
          </div>
        </div>
      )}

    </section>
  )
}

export default CreateReviewItems
