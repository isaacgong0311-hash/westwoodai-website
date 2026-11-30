import type { ReactNode } from "react";

interface PanelProps {
  children: ReactNode;
  className?: string;
  raised?: boolean;
}

/** The raised box used for callouts (next meeting, notices). */
export default function Panel({ children, className = "", raised = false }: PanelProps) {
  return (
    <div className={`rounded-lg shadow-card ${raised ? "bg-paper-raised" : "bg-white"} ${className}`}>
      {children}
    </div>
  );
}
