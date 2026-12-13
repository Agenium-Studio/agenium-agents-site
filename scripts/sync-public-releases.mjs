import fs from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {host,normalizeRelease} from './release-contract.mjs'
const output=new URL('../src/data/public-releases.ts',import.meta.url)
const api='https://api.github.com/repos/'+host+'/releases'
const headers={Accept:'application/vnd.github+json','User-Agent':'Agenium-release-sync'}
if(process.env.GITHUB_TOKEN)headers.Authorization='Bearer '+process.env.GITHUB_TOKEN
async function get(url,options){const r=await fetch(url,{...options,signal:AbortSignal.timeout(30000)});if(!r.ok)throw Error('HTTP '+r.status+' from '+url);return r}
const releases=[]
for(let page=1;page<=20;page++){
 const batch=await (await get(api+'?per_page=100&page='+page,{headers})).json()
 if(!Array.isArray(batch))throw Error('Expected release list')
 for(const r of batch){
  if(r.draft||!/^desktop-v\d+\.\d+\.\d+-preview$/.test(r.tag_name))continue
  const file=r.assets.find(a=>a.name==='release-manifest.json')
  const url='https://github.com/'+host+'/releases/download/'+r.tag_name+'/release-manifest.json'
  if(!file||file.browser_download_url!==url||file.size>100000)throw Error('Missing/invalid manifest for '+r.tag_name)
  const raw=Buffer.from(await (await get(url)).arrayBuffer())
  if(raw.length!==file.size||file.digest!=='sha256:'+createHash('sha256').update(raw).digest('hex'))throw Error('Manifest digest mismatch')
  const normalized=normalizeRelease(JSON.parse(raw.toString('utf8')),r)
  const sums=Buffer.from(await (await get(normalized.checksums)).arrayBuffer())
  const sumAsset=r.assets.find(a=>a.name==='SHA256SUMS.txt')
  if(sums.length!==sumAsset.size||sumAsset.digest!=='sha256:'+createHash('sha256').update(sums).digest('hex'))throw Error('Checksum file digest mismatch')
  if(sums.toString('utf8').trim().split(/\r?\n/).sort().join('\n')!==normalized.assets.map(a=>a.sha256+'  '+a.name).sort().join('\n'))throw Error('Checksum file disagrees with manifest')
  releases.push(normalized)
 }
 if(batch.length<100)break
 if(page===20)throw Error('Release pagination limit reached')
}
releases.sort((a,b)=>{const av=a.version.split('.').map(Number),bv=b.version.split('.').map(Number);return bv[0]-av[0]||bv[1]-av[1]||bv[2]-av[2]})
const type="export type PublicRelease = {version:string;tag:string;channel:string;sourceCommit:string;publishedAt:string;url:string;checksums:string;assets:{target:string;name:string;sha256:string;size:number;signing:string;url:string}[]}\n"
await fs.writeFile(output,type+'export const publicReleases: PublicRelease[] = '+JSON.stringify(releases,null,2)+'\n')
console.log('Verified public previews:',releases.length)
