import axe from "axe-core";
import { normalizeIssues } from "./normalizeIssues";
import { applyAutoFix } from "./autoFix";

let timer;

export function runA11yScan({
  severity,
  ignoreRules,
  autoFix,
  debounce,
  onResult,
  logLevel,
}) {
  clearTimeout(timer);

  timer = setTimeout(() => {
    if (typeof requestIdleCallback === "function") {
      requestIdleCallback(scan);
    } else {
      setTimeout(scan, 0);
    }
  }, debounce);

  function scan() {
    axe.run(document.body, {}, (err, results) => {
      if (err) return;

      let issues = normalizeIssues(results)
        .filter((i) => severity.includes(i.severity))
        .filter((i) => !ignoreRules.includes(i.rule));

      if (autoFix) applyAutoFix(issues);

      if (logLevel !== "silent") {
        issues.forEach((i) =>
          console.warn(`[react-a11y-annotator] ${i.message}`, i.node)
        );
      }

      onResult(issues);
    });
  }
}
