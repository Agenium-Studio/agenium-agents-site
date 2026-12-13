// Public integration metadata only; no profile bodies or secrets. Source blobs: b219e45bf030a4b29cc95084fc0591dc6e1fd68e (catalog), fc98a520592a24c15570bfa3adff46ba7514da68 (app registry), 0315121224ed50bf1e80a662aa8c8f6c0ab257aa (renderer support).
export const projects = {library:'https://github.com/Agenium-Studio/agenium-agents',desktop:'https://github.com/Agenium-Studio/agenium-agents-app',website:'https://github.com/Agenium-Studio/agenium-agents-site'} as const
export const integrations = [
  {
    "id": "claude-code",
    "label": "Claude Code",
    "format": "identity",
    "kind": "per-agent",
    "scope": {
      "user": true,
      "project": true
    },
    "dest": {
      "user": [
        ".claude/agents/{slug}.md"
      ],
      "project": [
        ".claude/agents/{slug}.md"
      ]
    },
    "version": "claude --version",
    "desktop": true
  },
  {
    "id": "codex",
    "label": "Codex",
    "format": "codex-toml",
    "kind": "per-agent",
    "scope": {
      "user": true,
      "project": true
    },
    "dest": {
      "user": [
        ".codex/agents/{slug}.toml"
      ],
      "project": [
        ".codex/agents/{slug}.toml"
      ]
    },
    "version": "codex --version",
    "desktop": true
  },
  {
    "id": "gemini-cli",
    "label": "Gemini CLI",
    "format": "gemini-md",
    "kind": "per-agent",
    "scope": {
      "user": true,
      "project": true
    },
    "dest": {
      "user": [
        ".gemini/agents/{slug}.md"
      ],
      "project": [
        ".gemini/agents/{slug}.md"
      ]
    },
    "version": "gemini --version",
    "desktop": true
  },
  {
    "id": "copilot",
    "label": "GitHub Copilot",
    "format": "identity",
    "kind": "per-agent",
    "scope": {
      "user": true,
      "project": true
    },
    "dest": {
      "user": [
        ".copilot/agents/{slug}.md",
        ".github/agents/{slug}.md"
      ],
      "project": [
        ".github/agents/{slug}.md"
      ]
    },
    "version": "gh copilot --version",
    "desktop": true
  },
  {
    "id": "qwen",
    "label": "Qwen Code",
    "format": "qwen-md",
    "kind": "per-agent",
    "scope": {
      "user": true,
      "project": true
    },
    "dest": {
      "user": [
        ".qwen/agents/{slug}.md"
      ],
      "project": [
        ".qwen/agents/{slug}.md"
      ]
    },
    "version": "qwen --version",
    "desktop": true
  },
  {
    "id": "cursor",
    "label": "Cursor",
    "format": "cursor-mdc",
    "kind": "per-agent",
    "scope": {
      "user": false,
      "project": true
    },
    "dest": {
      "user": [],
      "project": [
        ".cursor/rules/{slug}.mdc"
      ]
    },
    "version": "cursor --version",
    "desktop": true
  },
  {
    "id": "opencode",
    "label": "opencode",
    "format": "opencode-md",
    "kind": "per-agent",
    "scope": {
      "user": true,
      "project": true
    },
    "dest": {
      "user": [
        ".config/opencode/agents/{slug}.md"
      ],
      "project": [
        ".opencode/agents/{slug}.md"
      ]
    },
    "version": "opencode --version",
    "desktop": true
  },
  {
    "id": "osaurus",
    "label": "Osaurus",
    "format": "skill-md",
    "kind": "per-agent",
    "scope": {
      "user": true,
      "project": false
    },
    "dest": {
      "user": [
        ".osaurus/skills/{slug}/SKILL.md"
      ],
      "project": []
    },
    "version": "osaurus --version",
    "desktop": true
  },
  {
    "id": "aider",
    "label": "Aider",
    "format": "aider-conventions",
    "kind": "roster",
    "scope": {
      "user": false,
      "project": true
    },
    "dest": {
      "user": [],
      "project": [
        "CONVENTIONS.md"
      ]
    },
    "version": "aider --version",
    "desktop": false
  },
  {
    "id": "antigravity",
    "label": "Antigravity",
    "format": "skill-md",
    "kind": "per-agent",
    "scope": {
      "user": true,
      "project": true
    },
    "dest": {
      "user": [
        ".gemini/config/skills/{slug}/SKILL.md"
      ],
      "project": [
        ".agents/skills/{slug}/SKILL.md"
      ]
    },
    "version": "agy --version",
    "desktop": true
  },
  {
    "id": "kimi",
    "label": "Kimi",
    "format": "kimi-agent",
    "kind": "per-agent",
    "scope": {
      "user": true,
      "project": false
    },
    "dest": {
      "user": [
        ".config/kimi/agents/{slug}/agent.yaml",
        ".config/kimi/agents/{slug}/system.md"
      ],
      "project": []
    },
    "version": "kimi --version",
    "desktop": false
  },
  {
    "id": "openclaw",
    "label": "OpenClaw",
    "format": "openclaw-workspace",
    "kind": "per-agent",
    "scope": {
      "user": true,
      "project": false
    },
    "dest": {
      "user": [
        ".openclaw/agenium-agents/{slug}/SOUL.md",
        ".openclaw/agenium-agents/{slug}/AGENTS.md",
        ".openclaw/agenium-agents/{slug}/IDENTITY.md"
      ],
      "project": []
    },
    "version": "openclaw --version",
    "desktop": false
  },
  {
    "id": "windsurf",
    "label": "Windsurf",
    "format": "windsurf-rules",
    "kind": "roster",
    "scope": {
      "user": false,
      "project": true
    },
    "dest": {
      "user": [],
      "project": [
        ".windsurfrules"
      ]
    },
    "version": "windsurf --version",
    "desktop": false
  },
  {
    "id": "hermes",
    "label": "Hermes",
    "format": "hermes-router-plugin",
    "kind": "plugin",
    "scope": {
      "user": true,
      "project": false
    },
    "dest": {
      "user": [
        ".hermes/plugins/agenium-agents-router"
      ],
      "project": []
    },
    "version": "hermes --version",
    "desktop": false
  },
  {
    "id": "vibe",
    "label": "Mistral Vibe",
    "format": "vibe-toml",
    "kind": "per-agent",
    "scope": {
      "user": true,
      "project": true
    },
    "dest": {
      "user": [
        ".vibe/agents/{slug}.toml",
        ".vibe/prompts/{slug}.md"
      ],
      "project": [
        ".vibe/agents/{slug}.toml",
        ".vibe/prompts/{slug}.md"
      ]
    },
    "version": "vibe --version",
    "desktop": false
  },
  {
    "id": "zcode",
    "label": "ZCode",
    "format": "zcode-md",
    "kind": "per-agent",
    "scope": {
      "user": true,
      "project": true
    },
    "dest": {
      "user": [
        ".zcode/agents/{slug}.md"
      ],
      "project": [
        ".zcode/agents/{slug}.md"
      ]
    },
    "version": "zcode --version",
    "desktop": true
  },
  {
    "id": "dsh",
    "label": "DeepSeek Harness",
    "format": "skill-md",
    "kind": "per-agent",
    "scope": {
      "user": true,
      "project": true
    },
    "dest": {
      "user": [
        ".dsh/skills/{slug}/SKILL.md"
      ],
      "project": [
        ".dsh/skills/{slug}/SKILL.md"
      ]
    },
    "version": "dsh --version",
    "desktop": true
  }
]
export const desktopVersion = '0.3.3'
export const candidates = [
  {
    "id": "mac-silicon",
    "label": "macOS · Apple Silicon",
    "format": "DMG",
    "run": 49116958919,
    "artifact": 16677511718,
    "expires": "2026-12-16T13:48:16Z"
  },
  {
    "id": "mac-intel",
    "label": "macOS · Intel",
    "format": "DMG",
    "run": 49117576919,
    "artifact": 16678176751,
    "expires": "2026-12-16T14:01:40Z"
  },
  {
    "id": "mac-universal",
    "label": "macOS · Universal",
    "format": "DMG",
    "run": 49119436427,
    "artifact": 16679021264,
    "expires": "2026-12-16T14:16:14Z"
  },
  {
    "id": "windows-x64",
    "label": "Windows · x64",
    "format": "NSIS",
    "run": 49120476594,
    "artifact": 16679785668,
    "expires": "2026-12-16T14:29:25Z"
  },
  {
    "id": "windows-arm64",
    "label": "Windows · ARM64",
    "format": "NSIS",
    "run": 49121971950,
    "artifact": 16680051545,
    "expires": "2026-12-16T14:44:03Z"
  },
  {
    "id": "linux-x64",
    "label": "Linux · x64",
    "format": "Native Linux packages",
    "run": 49123354808,
    "artifact": 16680183825,
    "expires": "2026-12-16T14:56:19Z"
  }
]
