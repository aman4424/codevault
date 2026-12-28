
import { useState } from "react";
import MDEditor from "@uiw/react-md-editor";
import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";
import "./MarkdownEditor.css";
import { commands } from "@uiw/react-md-editor";

import {
  Bold,
  Italic,
  Strikethrough,
  Heading,
  TextQuote,
  Code,
  CodeXml,
  Link,
  List,
  ListOrdered,
  ListChecks,
  Pencil,
  Columns2,
  Eye,
  Maximize2,
  Minimize2,
} from "lucide-react";
const MarkdownEditor = ({formData,setFormData}) => {
   const [isExpanded, setIsExpanded] = useState(false);
   const customCommands = [
  // Text formatting
  {
    ...commands.bold,
    icon: <Bold size={16} strokeWidth={1.8} />,
  },
  {
    ...commands.italic,
    icon: <Italic size={16} strokeWidth={1.8} />,
  },
  {
    ...commands.strikethrough,
    icon: <Strikethrough size={16} strokeWidth={1.8} />,
  },

  commands.divider,

  // Content formatting
  {
    ...commands.title,
    icon: <Heading size={16} strokeWidth={1.8} />,
  },
  {
    ...commands.quote,
    icon: <TextQuote size={16} strokeWidth={1.8} />,
  },
  {
    ...commands.code,
    icon: <Code size={16} strokeWidth={1.8} />,
  },
  {
    ...commands.codeBlock,
    icon: <CodeXml size={16} strokeWidth={1.8} />,
  },

  commands.divider,

  // Links and lists
  {
    ...commands.link,
    icon: <Link size={16} strokeWidth={1.8} />,
  },
  {
    ...commands.unorderedListCommand,
    icon: <List size={16} strokeWidth={1.8} />,
  },
  {
    ...commands.orderedListCommand,
    icon: <ListOrdered size={16} strokeWidth={1.8} />,
  },
  {
    ...commands.checkedListCommand,
    icon: <ListChecks size={16} strokeWidth={1.8} />,
  },
];


const customExtraCommands = [
  {
    ...commands.codeEdit,
    icon: <Pencil size={16} strokeWidth={1.8} />,
  },
  {
    ...commands.codeLive,
    icon: <Columns2 size={16} strokeWidth={1.8} />,
  },
  {
    ...commands.codePreview,
    icon: <Eye size={16} strokeWidth={1.8} />,
  },
  
 {
  ...commands.fullscreen,

  render: (command, disabled, executeCommand) => (
    <button
      type="button"
      disabled={disabled}
      title={isExpanded ? "Collapse editor" : "Expand editor"}
      aria-label={isExpanded ? "Collapse editor" : "Expand editor"}
      onClick={(event) => {
        event.stopPropagation();
        executeCommand(command, command.groupName);
        setIsExpanded((expanded) => !expanded);
      }}
      className="cv-expand-btn"
    >
      {isExpanded
        ? <Minimize2 size={16} strokeWidth={2} />
        : <Maximize2 size={16} strokeWidth={2} />}
      <span>{isExpanded ? "Collapse editor" : "Expand editor"}</span>
    </button>
  ),
},
 
];
  return (
            // <div className="
            // [&_.w-md-editor]:bg-(--background)]
            // [&_.w-md-editor]:border
            // [&_.w-md-editor]:border-(--border)
            // [&_.w-md-editor]:rounded-xl
            // [&_.w-md-editor]:shadow-none
            // [&_.w-md-editor]:overflow-hidden

            // [&_.w-md-editor-toolbar]:bg-[var(--surface)]
            // [&_.w-md-editor-toolbar]:border-b
            // [&_.w-md-editor-toolbar]:border-[var(--border)]

            // [&_.w-md-editor-text]:bg-[var(--background)]
            // [&_.w-md-editor-preview]:bg-[var(--background)]
            // ">
            <div className="markdown-editor-container
  [&_.w-md-editor-toolbar]:bg-[var(--surface)]
  [&_.w-md-editor-toolbar]:border-b
  [&_.w-md-editor-toolbar]:border-[var(--border)]

  [&_.w-md-editor-toolbar_button]:rounded-md
  [&_.w-md-editor-toolbar_button]:text-[var(--muted)]
  [&_.w-md-editor-toolbar_button]:transition-colors

  [&_.w-md-editor-toolbar_button:hover]:bg-[var(--card)]
  [&_.w-md-editor-toolbar_button:hover]:text-[var(--primary)]
">
            <MDEditor
                value={formData.content}
                fullscreen={isExpanded}
                onChange={(value) =>
                setFormData(prev => ({
                    ...prev,
                    content: value || ""
                }))
                }
                height={350}
                preview="live"

                commands={customCommands}
                 extraCommands={customExtraCommands}
            />
        </div>
  )
}

export default MarkdownEditor
