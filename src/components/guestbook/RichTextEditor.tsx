"use client";

import { useCallback, useId, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import CharacterCount from "@tiptap/extension-character-count";
import { useTranslations } from "next-intl";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  List,
  ListOrdered,
  LinkIcon,
  Eraser,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MESSAGE_MAX } from "@/lib/validation/guestbook";
import { EmojiPickerButton } from "./EmojiPickerButton";

interface RichTextEditorProps {
  label: string;
  error?: string;
  onChange: (payload: { html: string; json: unknown; textLength: number }) => void;
}

function ToolbarButton({
  onClick,
  active,
  label,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={cn(
        "text-fg-muted hover:bg-bg-muted hover:text-fg flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)]",
        active && "bg-brand-soft text-brand",
      )}
    >
      {children}
    </button>
  );
}

export function RichTextEditor({ label, error, onChange }: RichTextEditorProps) {
  const t = useTranslations("guestbook.form.editor");
  const fieldId = useId();
  const errorId = error ? `${fieldId}-error` : undefined;
  const [linkPromptOpen, setLinkPromptOpen] = useState(false);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: false,
        blockquote: false,
        codeBlock: false,
        horizontalRule: false,
        strike: false,
        // Configured separately below with our own link/underline settings -
        // StarterKit already bundles both, so the defaults must be disabled
        // here to avoid "duplicate extension" warnings.
        link: false,
        underline: false,
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        autolink: true,
        protocols: ["http", "https"],
        HTMLAttributes: { rel: "noopener noreferrer ugc", target: "_blank" },
      }),
      Placeholder.configure({ placeholder: t("placeholder") }),
      CharacterCount.configure({ limit: MESSAGE_MAX }),
    ],
    editorProps: {
      attributes: {
        id: fieldId,
        role: "textbox",
        "aria-multiline": "true",
        "aria-label": label,
        "aria-describedby": errorId ?? "",
        "aria-invalid": error ? "true" : "false",
        class:
          "min-h-32 rounded-b-[var(--radius-md)] border border-t-0 border-border-strong bg-bg-raised px-3 py-2 text-fg focus:outline-none",
      },
    },
    onUpdate: ({ editor: currentEditor }) => {
      onChange({
        html: currentEditor.getHTML(),
        json: currentEditor.getJSON(),
        textLength: currentEditor.storage.characterCount.characters(),
      });
    },
  });

  const setLink = useCallback(() => {
    if (!editor) return;
    const previousUrl = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt(t("linkPrompt"), previousUrl ?? "https://");
    setLinkPromptOpen(false);
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  }, [editor, t]);

  if (!editor) return null;

  const charactersUsed = editor.storage.characterCount.characters();

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={fieldId} className="text-fg text-sm font-medium">
        {label}
      </label>
      <div
        role="toolbar"
        aria-label={label}
        className="border-border-strong bg-bg-muted flex flex-wrap items-center gap-0.5 rounded-t-[var(--radius-md)] border p-1"
      >
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBold().run()}
          active={editor.isActive("bold")}
          label={t("bold")}
        >
          <Bold aria-hidden="true" className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          active={editor.isActive("italic")}
          label={t("italic")}
        >
          <Italic aria-hidden="true" className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          active={editor.isActive("underline")}
          label={t("underline")}
        >
          <UnderlineIcon aria-hidden="true" className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editor.isActive("bulletList")}
          label={t("bulletList")}
        >
          <List aria-hidden="true" className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editor.isActive("orderedList")}
          label={t("orderedList")}
        >
          <ListOrdered aria-hidden="true" className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={setLink}
          active={editor.isActive("link") || linkPromptOpen}
          label={t("link")}
        >
          <LinkIcon aria-hidden="true" className="h-4 w-4" />
        </ToolbarButton>
        <EmojiPickerButton
          label={t("emoji")}
          onSelect={(emoji) => editor.chain().focus().insertContent(emoji).run()}
        />
        <ToolbarButton
          onClick={() => editor.chain().focus().clearNodes().unsetAllMarks().run()}
          label={t("clearFormatting")}
        >
          <Eraser aria-hidden="true" className="h-4 w-4" />
        </ToolbarButton>
        <span className="text-fg-muted ml-auto pr-2 text-xs">
          {charactersUsed}/{MESSAGE_MAX}
        </span>
      </div>
      <EditorContent editor={editor} />
      {error ? (
        <p id={errorId} role="alert" className="text-danger text-sm font-medium">
          {error}
        </p>
      ) : null}
    </div>
  );
}
