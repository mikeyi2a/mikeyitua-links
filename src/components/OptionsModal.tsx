import { type Ref } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { LinkItem } from "@/data/links";

const rowClass = "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium";

/** Native <dialog>: focus trapping and Escape to close come from the browser. */
export function OptionsModal({ link, ref }: { link: LinkItem; ref: Ref<HTMLDialogElement> }) {
  return (
    <dialog
      ref={ref}
      aria-label={link.title}
      // A click on the dialog element itself is a click on the backdrop.
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="m-auto w-[calc(100%-32px)] max-w-xs rounded-3xl p-0 backdrop:bg-black/60"
      style={{ backgroundColor: "var(--app-frame-bg)", color: "var(--app-on-surface)" }}
    >
      <div className="flex flex-col gap-2 p-4">
        <div className="flex items-center justify-between pl-1">
          <h2 className="text-base font-semibold">{link.title}</h2>
          <form method="dialog">
            <button aria-label="Close" className="cursor-pointer rounded-full p-1.5">
              <X size={16} />
            </button>
          </form>
        </div>
        {link.options?.map((option) =>
          option.href ? (
            <a
              key={option.label}
              href={option.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${rowClass} no-underline transition-opacity hover:opacity-80`}
              style={{ backgroundColor: "var(--app-surface-bg)" }}
            >
              {option.label}
              <ArrowUpRight size={16} aria-hidden />
            </a>
          ) : (
            <div
              key={option.label}
              className={rowClass}
              style={{
                backgroundColor: "var(--app-surface-bg)",
                color: "hsl(var(--muted-foreground))",
              }}
            >
              {option.label}
              <span className="text-xs">Coming soon</span>
            </div>
          ),
        )}
      </div>
    </dialog>
  );
}
