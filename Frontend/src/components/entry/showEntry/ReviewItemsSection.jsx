import { BookOpenCheck, Pencil, Plus, Trash2 } from "lucide-react";

const ReviewItemsSection = ({ items = [] }) => {
  return (
    <div className="bg-card pb-5 sm:pb-6">
      <div aria-hidden="true" className="w-full border-t-2 border-primary/50" />
      <section className="mx-4 mt-4 w-auto overflow-hidden rounded  bg-surface sm:mx-6">
      <header className="flex flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <div>
          <div className="flex items-center gap-2">
            <BookOpenCheck className="size-5 text-primary" />
            <h2 className="text-base font-semibold text-text">Review items</h2>
            <span className="rounded-full border border-border bg-card px-2 py-0.5 text-xs font-medium text-muted">
              {items.length}
            </span>
          </div>
          <p className="mt-1 text-sm text-muted">
            Recall prompts attached to this entry.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          <Plus size={16} />
          New review item
        </button>
      </header>

      {items.length === 0 ? (
        <div className="flex items-start gap-3 px-4 pb-6 pt-2 sm:px-6">
          <BookOpenCheck className="mt-0.5 size-5 shrink-0 text-muted" />
          <div>
            <h3 className="text-sm font-semibold text-text">No review items yet</h3>
            <p className="mt-1 max-w-sm text-sm text-muted">
              Create a prompt and answer to make this entry easier to recall later.
            </p>
          </div>
        </div>
      ) : (
        <div className="divide-y divide-border/70">
          {items.map((item, index) => (
            <article
              key={`${item.prompt}-${index}`}
              className="px-4 py-5 sm:px-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">
                    Prompt
                  </p>
                  <h3 className="mt-1 whitespace-pre-wrap text-sm font-semibold leading-5 text-text">
                    {item.prompt}
                  </h3>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    aria-label="Edit review item"
                    className="flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-text"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    type="button"
                    aria-label="Delete review item"
                    className="flex size-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-error/10 hover:text-error"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <div className="mt-4 border-t border-border/70 pt-3">
                <p className="text-xs font-medium uppercase tracking-wide text-muted">
                  Answer
                </p>
                <p className="mt-1 whitespace-pre-wrap text-sm leading-5 text-text/85">
                  {item.ans}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
      </section>
    </div>
  );
};

export default ReviewItemsSection;
