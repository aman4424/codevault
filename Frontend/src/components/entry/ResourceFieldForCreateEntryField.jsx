import { useState } from "react";
import { ChevronDown, ChevronUp, LayersPlus } from "lucide-react";

const resourceTypes = [
  "video",
  "article",
  "documentation",
  "course",
  "repository",
  "other",
];

const inputClassName = `
  w-full rounded-xl border border-border bg-background
  px-3 py-2.5 text-sm text-text shadow-sm
  outline-none transition-colors
  placeholder:text-muted/70
  focus:border-primary focus:ring-4 focus:ring-primary/10
`;

const ResourceFieldForCreateEntryField = ({ formData, setFormData }) => {
  const [isTypeDropdownOpen, setIsTypeDropdownOpen] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      resourceDetails: {
        ...prev.resourceDetails,
        [name]: value,
      },
    }));
  };

  const handleResourceTypeSelect = (resourceType) => {
    setFormData((prev) => ({
      ...prev,
      resourceDetails: {
        ...prev.resourceDetails,
        resourceType,
      },
    }));
    setIsTypeDropdownOpen(false);
  };

  const selectedResourceType = formData.resourceDetails.resourceType;

  return (
    <section
      hidden={formData.kind !== "resource"}
      className={`relative mt-2 rounded-2xl border border-border bg-card shadow-sm ${
        isTypeDropdownOpen ? "z-20" : ""
      }`}
    >
      <header className="flex items-center gap-3 rounded-t-2xl border-b border-border bg-surface/70 px-4 py-4 sm:px-5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <LayersPlus size={20} />
        </span>
        <div>
          <h2 className="font-semibold text-text">Resource details</h2>
          <p className="mt-0.5 text-xs text-muted">
            Save a useful resource and where to find it.
          </p>
        </div>
        <span className="ml-auto rounded-full border border-border px-2.5 py-1 text-xs font-medium text-muted">
          Resource
        </span>
      </header>

      <div className="grid grid-cols-1 gap-x-4 gap-y-4 p-4 sm:grid-cols-2 sm:p-5">
        <div>
          <label
            htmlFor="resource-url"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-muted"
          >
            Resource URL
          </label>
          <input
            id="resource-url"
            name="url"
            type="url"
            value={formData.resourceDetails.url}
            onChange={handleChange}
            placeholder="https://example.com/resource"
            className={inputClassName}
          />
        </div>

        <div>
          <label
            htmlFor="resource-platform"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-muted"
          >
            Platform
          </label>
          <input
            id="resource-platform"
            name="platform"
            value={formData.resourceDetails.platform}
            onChange={handleChange}
            placeholder="e.g. YouTube, MDN"
            className={inputClassName}
          />
        </div>

        <div className="relative sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold tracking-wide text-muted">
            Resource type
          </label>
          <button
            type="button"
            className="
              flex w-full items-center justify-between rounded-xl
              border border-border bg-background px-3 py-2.5
              text-left text-sm text-text shadow-sm transition-colors
              hover:border-primary focus-visible:border-primary
              focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/10
            "
            onClick={() => setIsTypeDropdownOpen((open) => !open)}
            aria-haspopup="listbox"
            aria-expanded={isTypeDropdownOpen}
          >
            <span className={selectedResourceType ? "text-text" : "text-muted"}>
              {selectedResourceType
                ? selectedResourceType.toUpperCase()
                : "Select a resource type"}
            </span>
            {isTypeDropdownOpen ? (
              <ChevronUp size={16} className="text-muted" />
            ) : (
              <ChevronDown size={16} className="text-muted" />
            )}
          </button>

          {isTypeDropdownOpen && (
            <ul
              role="listbox"
              className="
                absolute left-0 right-0 top-full z-30 mt-1
                overflow-hidden rounded-xl border border-border
                bg-card py-1 shadow-xl
              "
            >
              {resourceTypes.map((resourceType) => (
                <li key={resourceType} role="option" aria-selected={selectedResourceType === resourceType}>
                  <button
                    type="button"
                    className="
                      block w-full px-3 py-2 text-left text-sm text-text
                      transition-colors hover:bg-primary/10 hover:text-primary
                    "
                    onClick={() => handleResourceTypeSelect(resourceType)}
                  >
                    {resourceType.toUpperCase()}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default ResourceFieldForCreateEntryField;
