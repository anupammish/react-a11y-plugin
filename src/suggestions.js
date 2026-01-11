export function getSuggestion(ruleId) {
  switch (ruleId) {
    case "image-alt":
      return 'Add alt attribute to <img>. Use alt="" if image is decorative.';

    case "label":
      return "Form fields must have a <label> or aria-label.";

    case "button-name":
      return "Buttons must have readable text or aria-label.";

    case "aria-valid-attr":
      return "ARIA attributes must match valid roles.";

    case "color-contrast":
      return "Ensure sufficient color contrast for text readability.";

    default:
      return "Refer to WCAG accessibility guidelines.";
  }
}
