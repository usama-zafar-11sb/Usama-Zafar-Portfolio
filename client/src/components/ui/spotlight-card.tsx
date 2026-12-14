import { useCallback, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Card surface with a cursor-following glow. The pointer position is written
 * straight to CSS custom properties rather than React state, so tracking never
 * triggers a re-render and stays on the compositor.
 */
export default function SpotlightCard({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      node.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      node.style.setProperty("--my", `${event.clientY - rect.top}px`);
    },
    [],
  );

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={cn(
        "surface-card spotlight card-hover overflow-hidden",
        className,
      )}
      {...props}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
