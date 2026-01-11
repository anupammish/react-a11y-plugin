export function applyAutoFix(issues) {
  issues.forEach((issue) => {
    const el = issue.node;
    if (!el) return;

    switch (issue.rule) {
      case "button-name":
        if (!el.getAttribute("aria-label")) {
          el.setAttribute("aria-label", "Button");
        }
        break;

      case "image-alt":
        if (!el.hasAttribute("alt")) {
          el.setAttribute("alt", "");
        }
        break;

      case "aria-roles":
        if (el.tagName === "DIV" && el.onclick) {
          el.setAttribute("role", "button");
          el.setAttribute("tabindex", "0");
        }
        break;

      default:
        break;
    }
  });
}
