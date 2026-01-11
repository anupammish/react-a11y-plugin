import { useEffect, useRef, useState } from "react";
import { runA11yScan } from "./core/runA11yScan";
import { observeDOM } from "./core/observer";
import Overlay from "./overlay/Overlay";

export function A11yAnnotatorProvider({
  children,
  enabled = true,
  logLevel = "warning",
  highlight = true,
  autoFix = false,
  debounce = 500,
  severity = ["critical", "serious"],
  ignoreRules = [],
}) {
  const issuesRef = useRef([]);
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    if (!enabled || import.meta.env.PROD) return;

    const stop = observeDOM(() => {
      runA11yScan({
        severity,
        ignoreRules,
        autoFix,
        onResult: (results) => {
          issuesRef.current = results;
          setIssues(results);
        },
        logLevel,
        debounce,
      });
    });

    return stop;
  }, []);

  return (
    <>
      {children}
      {highlight && <Overlay issues={issues} />}
    </>
  );
}
