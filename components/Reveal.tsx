"use client";

import { useReveal } from "@/hooks/useReveal";
import type { ElementType, ReactNode } from "react";

export function Reveal({
  children,
  as: Tag = "div",
  className,
  group = false,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  group?: boolean;
}) {
  const ref = useReveal<HTMLElement>();
  return (
    <Tag ref={ref} className={className} {...(group ? { "data-reveal-group": "" } : { "data-reveal": "" })}>
      {children}
    </Tag>
  );
}
