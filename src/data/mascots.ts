import registry from './mascot-registry.json'

type MascotEntry = { name: string; category: string; asset: string | null; color: string | null; accessory: string | null; status: string }
const entries: Readonly<Record<string, MascotEntry>> = registry.entries
export function mascotFor(agentId: string): string | undefined {
 const entry = entries[agentId]
 return entry?.status === 'ready' ? entry.asset ?? undefined : undefined
}
