import fs from 'node:fs/promises'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
const org='Agenium-Studio', library=org+'/agenium-agents', desktop=org+'/agenium-agents-app', website=org+'/agenium-agents-site'
const projects={library:'https://github.com/'+library,desktop:'https://github.com/'+desktop,website:'https://github.com/'+website}
const site='https://agenium-studio.github.io/agenium-agents-site/'
const api=async route=>{
 if(!process.env.AGENIUM_METADATA_READ_TOKEN)return JSON.parse(execFileSync('gh',['api',route],{encoding:'utf8',stdio:['ignore','pipe','inherit']}))
 const r=await fetch('https://api.github.com/'+route,{headers:{Authorization:'Bearer '+process.env.AGENIUM_METADATA_READ_TOKEN,Accept:'application/vnd.github+json','User-Agent':'Agenium-metadata-sync'},signal:AbortSignal.timeout(30000)})
 if(!r.ok)throw Error('Private metadata API HTTP '+r.status)
 return r.json()
}
const revision=async repo=>(await api('repos/'+repo+'/branches/main')).commit.sha
const file=async(repo,ref,path)=>{const r=await api('repos/'+repo+'/contents/'+path+'?ref='+ref);assert.equal(r.encoding,'base64');assert.match(r.sha,/^[a-f0-9]{40}$/);return {sha:r.sha,content:Buffer.from(r.content,'base64').toString('utf8')}}
const [lr,dr]=await Promise.all([revision(library),revision(desktop)])
const [lm,am,rr,version,libRead,appRead]=await Promise.all([file(library,lr,'tools.json'),file(desktop,dr,'src-tauri/data/tools.json'),file(desktop,dr,'src-tauri/src/registry.rs'),file(desktop,dr,'package.json'),file(library,lr,'README.md'),file(desktop,dr,'README.md')])
const siteRead=await fs.readFile(new URL('../README.md',import.meta.url),'utf8')
for(const [name,c] of [['library',libRead.content],['desktop',appRead.content],['website',siteRead]]){
 for(const url of Object.values(projects))assert.ok(c.includes(url),name+' missing '+url)
 for(const route of ['#docs','#downloads'])assert.ok(c.includes(site+route),name+' missing '+route)
 assert.ok(!/https:\/\/(?:agencyagents\.app|github\.com\/AnkitParekh007\/agenium-agents)/i.test(c),name+' has legacy URL')
}
const formats=new Set(rr.content.match(/const IMPLEMENTED_FORMATS[\s\S]*?];/)?.[0].match(/"[^"]+"/g)?.map(s=>s.slice(1,-1))??[])
assert.ok(formats.size>0,'Cannot identify native renderer formats')
const registry=JSON.parse(am.content).tools, tools=JSON.parse(lm.content).tools
const str=(s)=>{assert.equal(typeof s,'string');assert.ok(s.length>0&&s.length<300&&!/[\r\n]/.test(s));return s}
const paths=a=>{assert.ok(Array.isArray(a));return a.map(str)}
const entries=Object.entries(tools).sort((a,b)=>a[1].order-b[1].order).map(([id,v])=>{
 assert.match(id,/^[a-z0-9-]+$/);assert.ok(['per-agent','roster','plugin'].includes(v.installKind))
 const app=registry[id]
 if(app){assert.equal(app.format,v.format,'Renderer contract drift: '+id);assert.equal(app.installKind,v.installKind,'Install kind drift: '+id)}
 assert.equal(typeof v.scope.user,'boolean');assert.equal(typeof v.scope.project,'boolean')
 return {id,label:str(v.label),format:str(v.format),kind:v.installKind,scope:{user:v.scope.user,project:v.scope.project},dest:{user:paths(v.dest.user),project:paths(v.dest.project)},version:[str(v.version.bin),...paths(v.version.args)].join(' '),desktop:!!app&&app.installKind!=='plugin'&&formats.has(app.format)}
})
assert.ok(entries.length>0)
const appVersion=JSON.parse(version.content).version;assert.match(appVersion,/^\d+\.\d+\.\d+$/)
const dest=new URL('../src/data/ecosystem.ts',import.meta.url)
const old=await fs.readFile(dest,'utf8'), candidateIndex=old.indexOf('export const candidates = ')
assert.ok(candidateIndex>0,'Candidate snapshot missing')
const next="// Public integration metadata only; no profile bodies or secrets. Source blobs: "+lm.sha+" (catalog), "+am.sha+" (app registry), "+rr.sha+" (renderer support).\nexport const projects = {library:'"+projects.library+"',desktop:'"+projects.desktop+"',website:'"+projects.website+"'} as const\nexport const integrations = "+JSON.stringify(entries,null,2)+"\nexport const desktopVersion = '"+appVersion+"'\n"+old.slice(candidateIndex)
if(process.argv.includes('--check'))assert.equal(next,old,'Integration metadata snapshot drift; run npm run sync:integrations')
else await fs.writeFile(dest,next)
console.log('Canonical README links verified; '+entries.length+' CLI integrations, '+entries.filter(x=>x.desktop).length+' desktop targets, source version '+appVersion)
