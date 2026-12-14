import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Info,
  type LucideIcon,
} from "lucide-react";

import { useToast } from "@/hooks/use-toast";
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast";

/**
 * Icon per toast variant.
 *
 * Kept here rather than at the call sites so every toast of a given kind is
 * marked identically, and so adding one never means touching the twenty-odd
 * places that raise toasts. Colour alone is not a sufficient signal — the icon
 * carries the same meaning for anyone who cannot separate the background hues.
 */
const VARIANT_ICON: Record<string, LucideIcon> = {
  success: CheckCircle2,
  destructive: XCircle,
  warning: AlertTriangle,
  info: Info,
};

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        const Icon = VARIANT_ICON[props.variant ?? "default"];

        return (
          <Toast key={id} {...props}>
            {Icon && (
              <Icon
                className="mt-0.5 h-5 w-5 shrink-0"
                strokeWidth={2.25}
                aria-hidden="true"
              />
            )}
            <div className="grid flex-1 gap-1">
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && (
                <ToastDescription>{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose />
          </Toast>
        );
      })}
      <ToastViewport />
    </ToastProvider>
  );
}
