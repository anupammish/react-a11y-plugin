import axe from "axe-core";
import { getSuggestion } from "./suggestions";

export function useA11yScan() {
  return (element = document) => {
    axe.run(element, {}, (err, results) => {
      if (err) throw err;

      results.violations.forEach((v) => {
        console.warn("Accessibility issue:", v.help);
        console.info("Suggestion:", getSuggestion(v.id));
      });
    });
  };
}
