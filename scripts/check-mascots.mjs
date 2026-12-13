import { readFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
const root = new URL('../', import.meta.url)
const read = path => readFileSync(new URL(path, root), 'utf8')
const registry = JSON.parse(read('src/data/mascot-registry.json'))
const source = read('src/data/agents.ts')
const marker = 'export const agents: Agent[] = '
const agents = JSON.parse(source.slice(source.indexOf(marker) + marker.length))
const entries = registry.entries
const files = readdirSync(new URL('public/mascots/',root))
const seen = new Set(), hashes = new Set(), colors = new Set()
if (Object.keys(entries).length !== agents.length) throw Error('Registry coverage mismatch')
for (const agent of agents) {
 const item = entries[agent.id]
 if (!item || item.name !== agent.name || item.category !== agent.category) throw Error('Missing or mismatched specialist: ' + agent.id)
 if (item.status === 'pending' && item.asset === null) continue
 if (item.status !== 'ready' || !/^[a-z0-9-]+\\.svg$/.test(item.asset) || seen.has(item.asset) || !/^#[0-9a-f]{6}$/i.test(item.color) || colors.has(item.color.toLowerCase()) || !item.accessory) throw Error('Invalid or duplicate mascot: ' + agent.id)
 const svg = read('public/mascots/' + item.asset)
 if (!svg.startsWith('<svg ') || !svg.includes('viewBox="0 0 240 240"') || /<(image|script|foreignObject)\\b|(?:href|src)\\s*=|\\son\\w+\\s*=/i.test(svg) || Buffer.byteLength(svg) > 12000) throw Error('Invalid SVG: ' + item.asset)
 const hash = createHash('sha256').update(svg).digest('hex')
 if (hashes.has(hash)) throw Error('Duplicate SVG content: ' + item.asset)
 seen.add(item.asset); hashes.add(hash); colors.add(item.color.toLowerCase())
}
if (files.length !== seen.size || files.some(file => !seen.has(file))) throw Error('Unexpected or unmapped mascot files')
const tracker = JSON.parse(read('docs/mascot-rollout.json'))
const pending = agents.filter(agent => entries[agent.id].status === 'pending').map(agent=>agent.id)
if (tracker.total !== agents.length || tracker.completed !== seen.size || tracker.remaining !== pending.length || JSON.stringify(tracker.pending.map(item=>item.id)) !== JSON.stringify(pending)) throw Error('Rollout tracker mismatch')
console.log('Verified ' + seen.size + ' unique SVG mascots, ' + pending.length + ' pending specialists')
