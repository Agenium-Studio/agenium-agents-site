export interface Agent { name:string; category:string; description:string; icon:string; summary:string }
export const agents: Agent[] = [
  {
    "category": "Engineering",
    "name": "Frontend Developer",
    "description": "Build accessible, responsive and performant web interfaces with practical component architecture.",
    "icon": "⌘",
    "summary": "Responsive UI, components and web performance."
  },
  {
    "category": "Engineering",
    "name": "Backend Architect",
    "description": "Design reliable APIs, data models and scalable service boundaries with clear trade-offs.",
    "icon": "◇",
    "summary": "APIs, architecture and reliable services."
  },
  {
    "category": "Engineering",
    "name": "AI Engineer",
    "description": "Design and integrate AI capabilities with careful evaluation and practical deployment constraints.",
    "icon": "✦",
    "summary": "AI integration, model workflows and deployment."
  },
  {
    "category": "Design",
    "name": "UI Designer",
    "description": "Create coherent interface designs, reusable visual patterns and usable design systems.",
    "icon": "◈",
    "summary": "Design systems and intuitive interfaces."
  },
  {
    "category": "Engineering",
    "name": "Code Reviewer",
    "description": "Review code for correctness, maintainability, security and useful test coverage.",
    "icon": "⊕",
    "summary": "Review changes and identify quality risks."
  },
  {
    "category": "Testing",
    "name": "Evidence Collector",
    "description": "Collect reproducible evidence, report findings clearly and verify outcomes against acceptance criteria.",
    "icon": "▦",
    "summary": "Verification, reproducible findings and quality evidence."
  }
]
