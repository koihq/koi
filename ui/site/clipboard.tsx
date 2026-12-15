import { Alert02Icon, Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export type CopyState = "idle" | "copied" | "failed";

/** Copies `text` and holds the outcome for a moment, so the control can say what happened. */
export function useClipboard(text: string, onFailure?: () => void) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);

    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
      onFailure?.();
    }

    timer.current = window.setTimeout(() => setState("idle"), 2600);
  }

  return { state, copy };
}

const status = {
  idle: "",
  copied: "Copied.",
  failed: "Copy failed. Select the text and copy it.",
};

/** An icon button that copies the text beside it. The icon swaps in place; a status line says it aloud. */
export function CopyButton({ text, label }: { text: string; label: string }) {
  const { state, copy } = useClipboard(text);

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="circle-sm"
        aria-label={label}
        onClick={copy}
        className="shrink-0 text-muted-foreground hover:text-foreground"
      >
        <span className="site-swap">
          <span data-on={state === "idle"} aria-hidden="true">
            <HugeiconsIcon icon={Copy01Icon} className="size-4" />
          </span>
          <span data-on={state === "copied"} aria-hidden="true">
            <HugeiconsIcon icon={Tick02Icon} className="size-4" />
          </span>
          <span data-on={state === "failed"} aria-hidden="true">
            <HugeiconsIcon icon={Alert02Icon} className="size-4" />
          </span>
        </span>
      </Button>
      <output className="sr-only">{status[state]}</output>
    </>
  );
}
