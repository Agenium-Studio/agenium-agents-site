// Curated discovery groups; not AI-generated recommendations or automatic teams.
// IDs reference the canonical catalog. Unlisted profiles remain available in Browse all.
export const missions = [
  {
    "id": "web",
    "title": "Build a web app",
    "subtitle": "Frontend · Backend",
    "icon": "⌘",
    "color": "#6833E7",
    "agentIds": [
      "engineering/engineering-frontend-developer.md",
      "engineering/engineering-backend-architect.md",
      "design/design-ui-designer.md",
      "engineering/engineering-software-architect.md",
      "testing/testing-test-automation-engineer.md",
      "engineering/engineering-mobile-app-builder.md",
      "testing/testing-api-tester.md",
      "engineering/engineering-code-reviewer.md",
      "engineering/engineering-rapid-prototyper.md"
    ]
  },
  {
    "id": "ai",
    "title": "Build with AI",
    "subtitle": "Models · Integration",
    "icon": "✦",
    "color": "#225C92",
    "agentIds": [
      "engineering/engineering-ai-engineer.md",
      "engineering/engineering-backend-architect.md",
      "engineering/engineering-software-architect.md",
      "engineering/engineering-devops-automator.md",
      "engineering/engineering-data-engineer.md",
      "specialized/agents-orchestrator.md",
      "engineering/engineering-ai-data-remediation-engineer.md"
    ]
  },
  {
    "id": "design",
    "title": "Design a product",
    "subtitle": "UI · UX · Research",
    "icon": "✿",
    "color": "#B82AB2",
    "agentIds": [
      "design/design-ui-designer.md",
      "design/design-ux-researcher.md",
      "engineering/engineering-frontend-developer.md",
      "product/product-manager.md",
      "design/design-ux-architect.md",
      "design/design-brand-guardian.md"
    ]
  },
  {
    "id": "ship",
    "title": "Ship & automate",
    "subtitle": "Testing · DevOps",
    "icon": "↗",
    "color": "#4952FE",
    "agentIds": [
      "engineering/engineering-devops-automator.md",
      "testing/testing-test-automation-engineer.md",
      "engineering/engineering-code-reviewer.md",
      "testing/testing-api-tester.md",
      "testing/testing-test-results-analyzer.md",
      "testing/testing-accessibility-auditor.md",
      "engineering/engineering-software-architect.md"
    ]
  },
  {
    "id": "plan",
    "title": "Plan a product",
    "subtitle": "Roadmaps · Strategy",
    "icon": "▤",
    "color": "#6833E7",
    "agentIds": [
      "product/product-manager.md",
      "design/design-ux-researcher.md",
      "engineering/engineering-software-architect.md",
      "product/product-sprint-prioritizer.md",
      "product/product-feedback-synthesizer.md",
      "engineering/engineering-rapid-prototyper.md"
    ]
  },
  {
    "id": "content",
    "title": "Create content",
    "subtitle": "Marketing · Editorial",
    "icon": "✎",
    "color": "#A22A9F",
    "agentIds": [
      "marketing/marketing-content-creator.md",
      "design/design-ui-designer.md",
      "product/product-manager.md",
      "marketing/marketing-social-media-strategist.md",
      "marketing/marketing-seo-specialist.md",
      "design/design-brand-guardian.md"
    ]
  }
] as const
