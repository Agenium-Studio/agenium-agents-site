export const host='Agenium-Studio/agenium-agents-site'
export const expected={ 'mac-silicon':['.dmg'],'mac-intel':['.dmg'],'mac-universal':['.dmg'],'windows-x64':['.exe'],'windows-arm64':['.exe'],'linux-x64':['.deb','.rpm','.AppImage']}
const require=(ok,msg)=>{if(!ok)throw Error(msg)}
export function normalizeRelease(m,r){
 require(m.schema===1&&m.product==='agenium-agents-desktop'&&m.channel==='preview','Unsupported manifest')
 require(/^\d+\.\d+\.\d+$/.test(m.version)&&m.tag==='desktop-v'+m.version+'-preview'&&r.tag_name===m.tag,'Version/tag mismatch')
 require(!r.draft&&r.prerelease===true&&m.nativeSmokeTest===true&&m.notarized===false&&m.updaterEnabled===false&&/^[a-f0-9]{40}$/.test(m.sourceCommit),'Release trust/status mismatch')
 require(Array.isArray(m.assets)&&m.assets.length===8,'Expected eight installers')
 require(new Set(m.assets.map(a=>a.name)).size===8,'Duplicate asset')
 const base='https://github.com/'+host+'/releases/download/'+m.tag+'/'
 const link=a=>{require(a&&a.state==='uploaded'&&a.browser_download_url===base+a.name,'Missing or noncanonical uploaded asset');return a.browser_download_url}
 const assets=m.assets.map(a=>{
  require(Object.hasOwn(expected,a.target)&&expected[a.target].some(ext=>a.name==='agenium-agents-'+m.version+'-'+a.target+ext),'Invalid installer name/target')
  require(/^[a-f0-9]{64}$/.test(a.sha256)&&Number.isSafeInteger(a.size)&&a.size>0&&a.signing===(a.target.startsWith('mac-')?'adhoc':'unsigned'),'Invalid installer metadata')
  const remote=r.assets.find(x=>x.name===a.name)
  require(remote?.size===a.size&&remote.digest==='sha256:'+a.sha256,'Remote installer size/digest mismatch')
  return {...a,url:link(remote)}
 })
 for(const [target,exts] of Object.entries(expected))require(exts.every(ext=>assets.some(a=>a.target===target&&a.name.endsWith(ext))),'Missing target: '+target)
 const checksum=r.assets.find(a=>a.name==='SHA256SUMS.txt')
 require(r.assets.length===10,'Unexpected release assets')
 return {version:m.version,tag:m.tag,channel:m.channel,sourceCommit:m.sourceCommit,publishedAt:r.published_at,url:'https://github.com/'+host+'/releases/tag/'+m.tag,checksums:link(checksum),assets}
}
