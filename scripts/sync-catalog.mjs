import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'
const sourcePath=process.argv[2]
if(!sourcePath)throw Error('Usage: node scripts/sync-catalog.mjs /path/to/agenium-agents')
const root=resolve(sourcePath)
const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim()
const revision=git('rev-parse','HEAD')
// Publication HOLD: no source revision is currently approved for a new export.
// Do not read private profile metadata or write public artifacts until reviewed.
throw new Error('Catalog export HOLD: explicit reviewed publication scope required')
const readme=git('show',revision+':README.md')
const manifest=JSON.parse(git('show',revision+':divisions.json')).divisions
const parse=(readme,divisions)=>{
 const start=readme.indexOf("## Browse the library"),end=readme.indexOf("\n## ",start+4);
 if(start<0||end<0)throw Error("Cannot locate library section");
 const agents=[], groups=[];let current,subgroup;
 for(const line of readme.slice(start,end).split("\n")){
  if(line.startsWith("### ")){const label=Object.values(divisions).find(d=>line.endsWith(d.label+" Division"))?.label;if(!label)throw Error(line);current=label;subgroup=undefined;groups.push({name:label,icon:line.slice(4,line.indexOf(label)).trim(),count:0});continue}
  if(line.startsWith("#### ")){subgroup=line.slice(5).trim();continue}
  if(!/^\|\s*.*\]\([^)]*\.md\)/.test(line))continue;
  const cells=line.split(/(?<!\\)\|/).slice(1,-1).map(s=>s.trim().replace(/\\\|/g,"|"));
  const m=cells[0].match(/^(.*?)\s*\[([^\]]+)\]\(([^)]+\.md)\)$/);
  if(!m||cells.length!==3||!current)throw Error(line);
  agents.push({id:m[3],category:current,name:m[2],icon:m[1].trim()||"✦",summary:cells[1],description:cells[2],...(subgroup?{subgroup}: {})});
  groups[groups.length-1].count++;
 }
 return {agents,groups};
}
const {agents,groups}=parse(readme,manifest)
const paths=git('ls-tree','-r','--name-only',revision).split('\n').filter(path=>Object.keys(manifest).includes(path.split('/')[0])&&path.endsWith('.md'))
const indexed=new Set(agents.map(agent=>agent.id))
if(indexed.size!==agents.length||paths.length!==agents.length||paths.some(path=>!indexed.has(path))||groups.length!==Object.keys(manifest).length)throw Error('Catalog coverage mismatch')
const data='// Generated from the canonical README\'s Browse the library section. See README for refresh steps.\nexport interface Agent { id:string; name:string; category:string; description:string; icon:string; summary:string; subgroup?:string }\nexport const catalogSource = '+JSON.stringify({repository:'Agenium-Studio/agenium-agents',revision,visibility:'private'})+' as const\nexport const divisions = '+JSON.stringify(groups,null,2)+' as const\nexport const agents: Agent[] = '+JSON.stringify(agents,null,2)+'\n'
writeFileSync('src/data/agents.ts',data)
writeFileSync('public/catalog-license.txt',git('show',revision+':LICENSE')+'\n')
console.log('Verified '+agents.length+' profiles across '+groups.length+' divisions at '+revision)
