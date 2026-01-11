import { useEffect } from "react";
import { highlightElements, clearHighlights } from "./highlight";

export default function Overlay({ issues }) {
  useEffect(() => {
    clearHighlights();
    highlightElements(issues);

    return () => clearHighlights();
  }, [issues]);

  return null;
}
