import { useState } from "react";
import { Sparkles, X } from "lucide-react";

const CreateReviewItemsModal = ({ setShow,setItem }) => {
  const [reviewItem, setReviewItem] = useState({prompt:"",ans:""})
  const canAdd = reviewItem.prompt.trim() !== "" && reviewItem.ans.trim() !== "";
 
 
  return (
    <div
      className="
        fixed inset-0 z-[300]
        flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm
        sm:items-center sm:p-6
      "
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setShow(false);
      }}
    >
      <div
        className="
          w-full max-w-xl overflow-hidden rounded-2xl border border-border
          bg-card shadow-2xl
        "
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-item-title"
      >
        <header className="flex items-start gap-3 border-b border-border bg-surface/70 px-5 py-4 sm:px-6">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Sparkles size={20} />
          </span>
          <div className="min-w-0 flex-1">
            <h2
              id="review-item-title"
              className="text-lg font-semibold text-text"
            >
              Add review item
            </h2>
            <p className="mt-0.5 text-sm text-muted">
              Create a question and answer for later recall.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShow(false)}
            className="
              flex size-9 shrink-0 items-center justify-center rounded-lg
              text-muted transition-colors hover:bg-card hover:text-text
            "
            aria-label="Close review item modal"
          >
            <X size={18} />
          </button>
        </header>

        <div className="flex flex-col">
          <div className="space-y-5 p-5 sm:p-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="review-item-prompt"
                  className="text-sm font-medium text-text"
                >
                  Prompt <span className="text-error">*</span>
                </label>
                <span className="text-xs text-muted">Question or cue</span>
              </div>
              <textarea
                id="review-item-prompt"
                name="prompt"
                required
                value={reviewItem.prompt}
                onChange={
                  (e)=>{e.preventDefault();
                    setReviewItem((prev)=>({
                      ...prev,
                      prompt:e.target.value
                    }))
                }}
                rows={3}
                placeholder="What should you remember or be able to explain?"
                className="
                  w-full resize-none rounded-xl border border-border bg-background
                  px-3 py-3 text-sm text-text
                  placeholder:text-muted/70
                  outline-none transition-colors
                  focus:border-primary focus:ring-4 focus:ring-primary/10
                "
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="review-item-answer"
                  className="text-sm font-medium text-text"
                >
                  Answer <span className="text-error">*</span>
                </label>
                <span className="text-xs text-muted">Keep it concise</span>
              </div>
              <textarea
                id="review-item-answer"
                name="answer"
                required
                value={reviewItem.ans}
                onChange={
                  (e)=>{e.preventDefault();
                    setReviewItem((prev)=>({
                      ...prev,
                      ans:e.target.value
                    }))
                }}
                rows={5}
                placeholder="Write the answer you want to recall..."
                className="
                  w-full min-h-[120px] resize-y rounded-xl border border-border
                  bg-background px-3 py-3 text-sm text-text
                  placeholder:text-muted/70
                  outline-none transition-colors
                  focus:border-primary focus:ring-4 focus:ring-primary/10
                "
              />
            </div>
          </div>

          <footer className="flex justify-end gap-3 border-t border-border bg-surface/40 px-5 py-4 sm:px-6">
            <button
              type="button"
              onClick={() => setShow(false)}
              className="
                rounded-lg border border-border px-4 py-2.5 text-sm
                font-medium text-muted transition-colors
                hover:bg-card hover:text-text
              "
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!canAdd}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                if (!canAdd) return;
                setItem((prev)=>[
                  ...prev,
                  {
                    prompt: reviewItem.prompt.trim(),
                    ans: reviewItem.ans.trim()
                  }
                ]);
                setShow(false);
              }}
              className="
                rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold
                text-white transition-colors hover:bg-primary-hover
                disabled:cursor-not-allowed disabled:opacity-50
              "
            >
              Add review item
            </button>
          </footer>
        </div>
      </div>
    </div>
  )
}

export default CreateReviewItemsModal
