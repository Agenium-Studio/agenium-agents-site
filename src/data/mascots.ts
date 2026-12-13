// Batches 01–02 — approved rounded robot artwork, keyed by canonical source path.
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
  "support/support-support-responder.md": "support-responder.webp",
  "engineering/engineering-backend-architect.md": "backend-architect.webp",
  "engineering/engineering-mobile-app-builder.md": "mobile-app-builder.webp",
  "engineering/engineering-devops-automator.md": "devops-automator.webp",
  "engineering/engineering-network-engineer.md": "network-engineer.webp",
  "engineering/engineering-data-engineer.md": "data-engineer.webp",
  "engineering/engineering-platform-engineer.md": "platform-engineer.webp",
  "engineering/engineering-database-optimizer.md": "database-optimizer.webp",
  "engineering/engineering-software-architect.md": "software-architect.webp",
  "engineering/engineering-sre.md": "sre.webp",
  "engineering/engineering-api-platform-engineer.md": "api-platform-engineer.webp"
})
export function mascotFor(agentId:string){return mascots[agentId]}
