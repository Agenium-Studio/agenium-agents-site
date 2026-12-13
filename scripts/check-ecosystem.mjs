import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
const text=await fs.readFile(new URL('../src/data/ecosystem.ts',import.meta.url),'utf8')
const readme=await fs.readFile(new URL('../README.md',import.meta.url),'utf8')
const match=text.match(/export const integrations = (\[[\s\S]*?\])\nexport const desktopVersion/)
assert.ok(match,'No integration snapshot')
const tools=JSON.parse(match[1])
assert.equal(new Set(tools.map(t=>t.id)).size,tools.length,'Duplicate integration')
for(const t of tools){
 assert.match(t.id,/^[a-z0-9-]+$/)
 assert.ok(t.label&&t.format&&t.version)
 assert.ok(['per-agent','roster','plugin'].includes(t.kind))
 assert.ok(!t.desktop||t.kind!=='plugin')
 assert.equal(typeof t.desktop,'boolean')
 assert.equal(typeof t.scope.user,'boolean');assert.equal(typeof t.scope.project,'boolean')
 assert.ok(Array.isArray(t.dest.user)&&Array.isArray(t.dest.project))
}
for(const n of ['agenium-agents','agenium-agents-app','agenium-agents-site'])assert.ok(readme.includes('https://github.com/Agenium-Studio/'+n),'Missing canonical repository')
for(const route of ['#docs','#downloads'])assert.ok(readme.includes('https://agenium-studio.github.io/agenium-agents-site/'+route),'Missing destination')
assert.ok(!/https:\/\/(?:agencyagents\.app|github\.com\/AnkitParekh007\/agenium-agents)/i.test(readme),'Legacy URL')
console.log('Public ecosystem snapshot verified:',tools.length,'integrations')
