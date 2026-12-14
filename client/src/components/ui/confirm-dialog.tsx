import * as React from "react";
import {
  AlertTriangle,
  Trash2,
  Info,
  HelpCircle,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export type ConfirmTone = "danger" | "warning" | "info" | "question";

export interface ConfirmOptions {
  title: string;
  description?: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: ConfirmTone;
}

/**
 * Per-tone icon and its badge colouring.
 *
 * Tinted rather than solid: the badge should read as a semantic marker beside
 * the title, not compete with the confirm button for attention.
 */
const TONE: Record<
  ConfirmTone,
  { Icon: LucideIcon; badge: string; confirmVariant: "destructive" | "default" }
> = {
  danger: {
    Icon: Trash2,
    badge: "bg-destructive/10 text-destructive ring-1 ring-destructive/20",
    confirmVariant: "destructive",
  },
  warning: {
    Icon: AlertTriangle,
    badge: "bg-warning/10 text-warning ring-1 ring-warning/20",
    confirmVariant: "default",
  },
  info: {
    Icon: Info,
    badge: "bg-info/10 text-info ring-1 ring-info/20",
    confirmVariant: "default",
  },
  question: {
    Icon: HelpCircle,
    badge: "bg-primary/10 text-primary ring-1 ring-primary/20",
    confirmVariant: "default",
  },
};

type ConfirmFn = (options: ConfirmOptions) => Promise<boolean>;

const ConfirmContext = React.createContext<ConfirmFn | null>(null);

/**
 * Promise-based confirmation, as a drop-in replacement for `window.confirm`.
 *
 * Returning a promise is what keeps call sites honest: the existing
 * `if (!confirm(...)) return` shape becomes `if (!(await confirm(...))) return`,
 * so control flow is unchanged and no handler has to be restructured into
 * callbacks or extra component state.
 *
 * @example
 * const confirm = useConfirm();
 * if (!(await confirm({ title: "Delete this?", tone: "danger" }))) return;
 */
export function useConfirm(): ConfirmFn {
  const ctx = React.useContext(ConfirmContext);
  if (!ctx) {
    throw new Error("useConfirm must be used within <ConfirmProvider>");
  }
  return ctx;
}

export function ConfirmProvider({ children }: { children: React.ReactNode }) {
  const [options, setOptions] = React.useState<ConfirmOptions | null>(null);
  const [open, setOpen] = React.useState(false);

  // Held in a ref so resolving never depends on a render having flushed.
  const resolverRef = React.useRef<((value: boolean) => void) | null>(null);

  const settle = React.useCallback((result: boolean) => {
    resolverRef.current?.(result);
    resolverRef.current = null;
    setOpen(false);
  }, []);

  const confirm = React.useCallback<ConfirmFn>((opts) => {
    return new Promise<boolean>((resolve) => {
      // A confirmation raised while one is already pending would otherwise
      // strand the first promise forever; answer it as declined.
      resolverRef.current?.(false);
      resolverRef.current = resolve;
      setOptions(opts);
      setOpen(true);
    });
  }, []);

  const tone = TONE[options?.tone ?? "question"];
  const { Icon } = tone;

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}

      <AlertDialog
        open={open}
        onOpenChange={(next) => {
          // Covers Escape and any programmatic close: an unanswered dialog
          // must resolve, or the awaiting caller hangs.
          if (!next) settle(false);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex items-start gap-4">
              <span
                className={cn(
                  "grid h-11 w-11 shrink-0 place-items-center rounded-2xl",
                  tone.badge,
                )}
                aria-hidden="true"
              >
                <Icon className="h-5 w-5" strokeWidth={2.25} />
              </span>
              <div className="min-w-0 flex-1 space-y-1.5 text-left">
                <AlertDialogTitle>{options?.title}</AlertDialogTitle>
                {options?.description && (
                  <AlertDialogDescription>
                    {options.description}
                  </AlertDialogDescription>
                )}
              </div>
            </div>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel asChild>
              <Button
                variant="outline"
                onClick={() => settle(false)}
                className="w-full sm:w-auto"
              >
                {options?.cancelLabel ?? "Cancel"}
              </Button>
            </AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button
                variant={tone.confirmVariant}
                onClick={() => settle(true)}
                className="w-full sm:w-auto"
              >
                {options?.confirmLabel ?? "Confirm"}
              </Button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ConfirmContext.Provider>
  );
}
