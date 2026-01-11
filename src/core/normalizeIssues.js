export function normalizeIssues(results) {
  const issues = [];

  results.violations.forEach((v) => {
    v.nodes.forEach((node) => {
      issues.push({
        rule: v.id,
        severity: v.impact || "minor",
        message: v.help,
        fix: v.helpUrl,
        html: node.html,
        node: node.target?.[0] ? document.querySelector(node.target[0]) : null,
      });
    });
  });

  return issues;
}
