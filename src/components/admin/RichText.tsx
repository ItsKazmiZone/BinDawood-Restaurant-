import { useRef } from "react";
import { Bold, Italic, Heading2, List, ListOrdered, Link2, Image as ImageIcon } from "lucide-react";
import { uploadMedia } from "@/lib/cms";
import { toast } from "sonner";

/** Lightweight WYSIWYG editor storing HTML. No external dependencies. */
export function RichText({ value, onChange }: { value: string; onChange: (html: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function cmd(command: string, arg?: string) {
    document.execCommand(command, false, arg);
    if (ref.current) onChange(ref.current.innerHTML);
  }

  async function insertImage(file: File) {
    try {
      const url = await uploadMedia(file, "pages");
      cmd("insertImage", url);
    } catch (e) {
      toast.error("Upload failed: " + (e as Error).message);
    }
  }

  const Btn = ({ icon: Icon, action }: { icon: typeof Bold; action: () => void }) => (
    <button
      type="button"
      onMouseDown={(e) => {
        e.preventDefault();
        action();
      }}
      className="rounded p-1.5 hover:bg-muted"
    >
      <Icon className="h-4 w-4" />
    </button>
  );

  return (
    <div className="rounded-md border">
      <div className="flex flex-wrap items-center gap-1 border-b bg-muted/40 p-1">
        <Btn icon={Bold} action={() => cmd("bold")} />
        <Btn icon={Italic} action={() => cmd("italic")} />
        <Btn icon={Heading2} action={() => cmd("formatBlock", "<h2>")} />
        <Btn icon={List} action={() => cmd("insertUnorderedList")} />
        <Btn icon={ListOrdered} action={() => cmd("insertOrderedList")} />
        <Btn
          icon={Link2}
          action={() => {
            const url = prompt("Link URL");
            if (url) cmd("createLink", url);
          }}
        />
        <Btn icon={ImageIcon} action={() => fileRef.current?.click()} />
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) insertImage(f);
            e.target.value = "";
          }}
        />
      </div>
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onInput={(e) => onChange((e.target as HTMLDivElement).innerHTML)}
        className="prose prose-sm max-w-none min-h-[200px] p-3 focus:outline-none"
        dangerouslySetInnerHTML={{ __html: value }}
      />
    </div>
  );
}
