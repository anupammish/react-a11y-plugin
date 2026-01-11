export function highlightElements(issues) {
  issues.forEach((issue) => {
    const el = issue.node;
    if (!el) return;

    el.dataset.__a11y = "true";
    el.style.outline = "2px solid #ff4d4f";
    el.style.outlineOffset = "2px";
    el.title = `${issue.message}\nFix: ${issue.fix}`;
  });
}

export function clearHighlights() {
  document.querySelectorAll('[data-__a11y="true"]').forEach((el) => {
    el.style.outline = "";
    el.style.outlineOffset = "";
    el.removeAttribute("data-__a11y");
    el.removeAttribute("title");
  });
}
