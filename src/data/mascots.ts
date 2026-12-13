// Batch 01 — approved rounded robot artwork, keyed by canonical source path.
// Keep this separate from the generated catalog so imports cannot erase artwork assignments.
export const mascots: Readonly<Record<string,string>> = Object.freeze({
  "support/support-legal-compliance-checker.md": "legal-compliance-checker.webp",
  "finance/finance-financial-analyst.md": "financial-analyst.webp",
  "security/security-architect.md": "security-architect.webp",
  "engineering/engineering-frontend-developer.md": "frontend-developer.webp",
  "engineering/engineering-ai-engineer.md": "ai-engineer.webp",
  "design/design-ui-designer.md": "ui-designer.webp",
  "product/product-manager.md": "product-manager.webp",
  "sales/sales-deal-strategist.md": "deal-strategist.webp",
  "marketing/marketing-growth-hacker.md": "growth-hacker.webp",
  "support/support-support-responder.md": "support-responder.webp"
})
export function mascotFor(agentId:string){return mascots[agentId]}
