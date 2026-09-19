import { Suspense, useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import { findTool } from "@/lib/tool-registry";
import { recordToolVisit } from "@/lib/recent-tools";
import { ToolLayout } from "@/components/tool-layout";

export function ToolPage(): React.JSX.Element {
  const { toolId } = useParams<{ section: string; toolId: string }>();
  const tool = toolId ? findTool(toolId) : undefined;

  useEffect(() => {
    if (tool) recordToolVisit(tool.id);
  }, [tool]);

  if (!tool) return <Navigate to="/" replace />;

  const ToolComponent = tool.Component;

  return (
    <ToolLayout tool={tool}>
      <Suspense
        fallback={
          <div className="text-on-surface-variant py-12 text-center text-sm">
            Loading tool…
          </div>
        }
      >
        <ToolComponent />
      </Suspense>
    </ToolLayout>
  );
}
