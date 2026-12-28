import { Code2, Lightbulb } from "lucide-react";

const detailFields = [
  {
    name: "platform",
    label: "Platform",
    placeholder: "e.g. LeetCode, Codeforces",
  },
  {
    name: "problemUrl",
    label: "Problem URL",
    placeholder: "https://example.com/problem",
    fullWidth: true,
  },
  {
    name: "externalProblemId",
    label: "Problem ID",
    placeholder: "e.g. 1124-2A",
  },
  {
    name: "difficulty",
    label: "Difficulty",
    placeholder: "e.g. Medium",
  },
  {
    name: "rating",
    label: "Rating",
    placeholder: "e.g. 1200",
    inputMode: "numeric",
  },
  {
    name: "solvedAt",
    label: "Solved on",
    type: "date",
  },
  {
    name: "solutionLanguage",
    label: "Solution language",
    placeholder: "e.g. C++",
  },
];

const reflectionFields = [
  {
    name: "trigger",
    label: "Trigger",
    placeholder: "What made you recognize this approach?",
    multiline: true,
  },
  {
    name: "mistake",
    label: "Mistake",
    placeholder: "What would you do differently next time?",
    multiline: true,
  },
  {
    name: "keyInsight",
    label: "Key insight",
    placeholder: "What was the main idea that unlocked the solution?",
    multiline: true,
  },
  {
    name: "pattern",
    label: "Pattern",
    placeholder: "e.g. Sliding window",
  },
  {
    name: "revisionNote",
    label: "Revision note",
    placeholder: "What should you remember when revisiting this?",
    multiline: true,
  },
];

const controlClassName = `
  w-full rounded-xl border border-border bg-background
  px-3 py-2.5 text-sm text-text shadow-sm
  outline-none transition-colors
  placeholder:text-muted/70
  focus:border-primary focus:ring-4 focus:ring-primary/10
`;

const ProblemFieldsForCreateEntryModal = ({ formData, setFormData }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    const fieldValue =
      name === "rating" ? value.replace(/[^0-9]/g, "") : value;

    setFormData((prev) => ({
      ...prev,
      problemDetails: {
        ...prev.problemDetails,
        [name]: fieldValue,
      },
    }));
  };

  const renderField = ({
    name,
    label,
    placeholder,
    type = "text",
    inputMode,
    multiline,
    fullWidth,
  }) => {
    const value = formData.problemDetails[name] ?? "";
    const inputValue =
      type === "date" && value ? String(value).slice(0, 10) : value;

    return (
      <div
        key={name}
        className={fullWidth ? "sm:col-span-2" : undefined}
      >
        <label
          className="mb-1.5 block text-xs font-semibold tracking-wide text-muted"
          htmlFor={name}
        >
          {label}
        </label>
        {multiline ? (
          <textarea
            id={name}
            name={name}
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            rows={3}
            className={`${controlClassName} min-h-[88px] resize-y`}
          />
        ) : (
          <input
            id={name}
            name={name}
            value={inputValue}
            onChange={handleChange}
            type={type}
            inputMode={inputMode}
            placeholder={placeholder}
            className={controlClassName}
          />
        )}
      </div>
    );
  };

  return (
    <section
      hidden={formData.kind !== "problem"}
      className="mt-2 overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
    >
      <header className="flex items-center gap-3 border-b border-border bg-surface/70 px-4 py-4 sm:px-5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Code2 size={20} />
        </span>
        <div>
          <h2 className="font-semibold text-text">Problem details</h2>
          <p className="mt-0.5 text-xs text-muted">
            Capture the source, solution context, and what you learned.
          </p>
        </div>
        <span className="ml-auto rounded-full border border-border px-2.5 py-1 text-xs font-medium text-muted">
          Problem
        </span>
      </header>

      <div className="space-y-6 p-4 sm:p-5">
        <section>
          <div className="mb-3">
            <h3 className="text-sm font-semibold text-text">Solve details</h3>
            <p className="mt-0.5 text-xs text-muted">
              Basic information about the problem and your solution.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
            {detailFields.map(renderField)}
          </div>
        </section>

        <section className="border-t border-border pt-5">
          <div className="mb-3 flex items-start gap-2">
            <Lightbulb className="mt-0.5 shrink-0 text-primary" size={18} />
            <div>
              <h3 className="text-sm font-semibold text-text">
                Learning notes
              </h3>
              <p className="mt-0.5 text-xs text-muted">
                Record the insight so it is easier to recall next time.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
            {reflectionFields.map(renderField)}
          </div>
        </section>
      </div>
    </section>
  );
};

export default ProblemFieldsForCreateEntryModal;
