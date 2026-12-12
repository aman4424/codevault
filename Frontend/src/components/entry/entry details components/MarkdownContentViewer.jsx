import MarkdownPreview from "@uiw/react-markdown-preview";
import "@uiw/react-markdown-preview/markdown.css";

const MarkdownContentViewer = ({ entry }) => {
  return (
    <div className="border-t border-border bg-card">
      <h1 className="px-2 pt-2 text-2xl">
        {entry.kind === "note"
          ? "Notes"
          : entry.kind === "problem"
            ? "Solution and Explanation"
            : "Resource Description"}
      </h1>
      <MarkdownPreview
        source={entry.content || ""}
        style={{ padding: "10px 20px",backgroundColor:"var(--card)"}}
        
      />
    </div>
  );
};

export default MarkdownContentViewer;