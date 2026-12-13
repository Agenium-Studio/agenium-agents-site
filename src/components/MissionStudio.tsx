import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { agents, divisions, catalogSource, type Agent } from '../data/agents'
import { mascotFor } from '../data/mascots'
import { missions } from '../data/missions'
import { AgentMascot } from './AgentMascot'

type Tab = 'overview'|'deployment'|'related'
const PAGE_SIZE=18
const STORAGE='agenium-mission-studio-v1'
const targets=[{name:'Claude Code',path:'.claude/agents/',icon:'✳'},{name:'Cursor',path:'.cursor/rules/',icon:'◈'},{name:'Codex',path:'.codex/agents/',icon:'⌘'}] as const
type Target=typeof targets[number]['name']
type Filters={mission:string;query:string;division:string;sort:'source'|'name';mascots:boolean;selected:string}
const defaults:Filters={mission:'',query:'',division:'All',sort:'source',mascots:false,selected:''}
function initial():Filters{
 let result={...defaults}
 try{
  const raw=JSON.parse(localStorage.getItem(STORAGE)||'null')
  if(raw&&typeof raw==='object')result={
   mission:missions.some(m=>m.id===raw.mission)?raw.mission:'',
   query:typeof raw.query==='string'?raw.query.slice(0,300):'',
   division:divisions.some(d=>d.name===raw.division)?raw.division:'All',
   sort:raw.sort==='name'?'name':'source',mascots:raw.mascots===true,
   selected:agents.some(a=>a.id===raw.selected)?raw.selected:''
  }
 }catch{/* Storage is optional. */}
 const linked=new URLSearchParams(location.search).get('specialist')
 if(linked&&agents.some(a=>a.id===linked))result={...defaults,selected:linked}
 return result
}
function sourceUrl(agent:Agent){return 'https://github.com/'+catalogSource.repository+'/blob/'+catalogSource.revision+'/'+agent.id.split('/').map(encodeURIComponent).join('/')}
function profileUrl(agent:Agent){const url=new URL(location.href);url.searchParams.set('specialist',agent.id);url.hash='agents';return url.href}
function Profile({agent,related,onSelect}:{agent:Agent;related:Agent[];onSelect:(id:string)=>void}){
 const [tab,setTab]=useState<Tab>('overview')
 const [chosen,setChosen]=useState<Target[]>([])
 const [feedback,setFeedback]=useState('This preview does not install or modify files.')
 const [share,setShare]=useState('')
 const tabs:Tab[]=['overview','deployment','related']
 const refs=useRef<(HTMLButtonElement|null)[]>([])
 function changeTab(next:Tab){setTab(next)}
 async function copyLink(){try{await navigator.clipboard.writeText(profileUrl(agent));setShare('Profile link copied.')}catch{setShare('Copy the profile link from the field below.')}}
 return <div className="ms-profile">
  <div className="ms-profile-head"><AgentMascot key={agent.id} agentId={agent.id} fallbackIcon={agent.icon} category={agent.category} large/><div className="ms-profile-heading"><span className="ms-category"><i/> {agent.category}</span><h3>{agent.name}</h3><p>{agent.subgroup||'Specialist instruction profile'}</p></div></div>
  <div className="ms-tabs" role="tablist" aria-label="Specialist profile sections">{tabs.map((t,i)=><button key={t} ref={el=>{refs.current[i]=el}} type="button" role="tab" id={'ms-tab-'+t} aria-controls={'ms-panel-'+t} aria-selected={tab===t} tabIndex={tab===t?0:-1} onClick={()=>changeTab(t)} onKeyDown={e=>{let n=i;if(e.key==='ArrowRight')n=(i+1)%3;else if(e.key==='ArrowLeft')n=(i+2)%3;else if(e.key==='Home')n=0;else if(e.key==='End')n=2;else return;e.preventDefault();changeTab(tabs[n]);refs.current[n]?.focus()}}>{t[0].toUpperCase()+t.slice(1)}</button>)}</div>
  <div id="ms-panel-overview" role="tabpanel" aria-labelledby="ms-tab-overview" hidden={tab!=='overview'} className="ms-panel">
   <div className="ms-block"><h4>Core specialty</h4><p>{agent.summary}</p><div className="ms-skills">{agent.summary.split(',').map((s,i)=><span key={i}>{s.trim()}</span>)}</div></div>
   <div className="ms-block"><h4>When to use this specialist</h4><p>{agent.description}</p></div>
   <a className="ms-source" href={sourceUrl(agent)} target="_blank" rel="noopener noreferrer">View Markdown source ↗</a><p className="ms-note">Source repository access required.</p>
   <button type="button" className="button primary ms-primary" onClick={()=>changeTab('deployment')}>Explore deployment options ↗</button>
   <div className="ms-share"><button type="button" className="ms-text-button" onClick={copyLink}>Copy profile link ↗</button><p role="status" className="ms-note">{share}</p>{share&&share!=='Profile link copied.'&&<input aria-label="Shareable specialist link" readOnly value={profileUrl(agent)} onFocus={e=>e.target.select()}/>}</div>
  </div>
  <div id="ms-panel-deployment" role="tabpanel" aria-labelledby="ms-tab-deployment" hidden={tab!=='deployment'} className="ms-panel">
   <div className="ms-block"><h4>Choose your tools</h4><p>Preview compatible instruction destinations. No files will be written.</p></div>
   <div className="ms-targets">{targets.map(t=><label key={t.name} className="ms-target"><input type="checkbox" checked={chosen.includes(t.name)} onChange={e=>{setChosen(prev=>e.target.checked?[...prev,t.name]:prev.filter(x=>x!==t.name));setFeedback('Select targets to preview. No files changed.')}}/><span aria-hidden="true" className="ms-target-icon">{t.icon}</span><span><strong>{t.name}</strong><small>{t.path}</small></span></label>)}</div>
   <button type="button" className="button primary ms-primary" onClick={()=>setFeedback(chosen.length?'Preview: '+agent.name+' → '+chosen.join(', ')+'. No files changed.':'Choose at least one deployment target.')}>Preview selected targets</button><p className="ms-note ms-feedback" role="status">{feedback}</p>
  </div>
  <div id="ms-panel-related" role="tabpanel" aria-labelledby="ms-tab-related" hidden={tab!=='related'} className="ms-panel"><div className="ms-block"><h4>Explore alongside this specialist</h4><p>Other profiles matching your current mission and filters.</p></div>{related.length?related.map(a=><button type="button" className="ms-related" key={a.id} onClick={()=>onSelect(a.id)}><AgentMascot key={a.id} agentId={a.id} fallbackIcon={a.icon} category={a.category}/><span><strong>{a.name}</strong><small>{a.category}</small></span><span aria-hidden="true" className="ms-chevron">›</span></button>):<p className="ms-note">No other matching profiles. Clear filters to explore more.</p>}</div>
 </div>
}

export function MissionStudio(){
 const [filters,setFilters]=useState<Filters>(initial)
 const [page,setPage]=useState<number|null>(null)
 const [mobileDetail,setMobileDetail]=useState(false)
 const detailRef=useRef<HTMLDivElement>(null)
 const rosterRef=useRef<HTMLDivElement>(null)
 const selectedButton=useRef<HTMLButtonElement>(null)
 const mission=missions.find(m=>m.id===filters.mission)
 const illustratedCount=useMemo(()=>agents.filter(a=>mascotFor(a.id)).length,[])
 const filtered=useMemo(()=>{
  const terms=filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const ids=mission?new Set<string>(mission.agentIds):null
  const list=agents.filter(a=>(!ids||ids.has(a.id))&&(filters.division==='All'||a.category===filters.division)&&(!filters.mascots||Boolean(mascotFor(a.id)))&&terms.every(t=>[a.name,a.summary,a.description,a.category,a.subgroup||''].join(' ').toLowerCase().includes(t)))
  if(filters.sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name))
  else if(mission){const order:readonly string[]=mission.agentIds;list.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id))}
  return list
 },[filters.query,filters.division,filters.sort,filters.mascots,mission])
 const pages=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE))
 const found=filtered.findIndex(a=>a.id===filters.selected)
 const currentPage=Math.min(pages,Math.max(1,page??(found>=0?Math.floor(found/PAGE_SIZE)+1:1)))
 const offset=(currentPage-1)*PAGE_SIZE
 const visible=filtered.slice(offset,offset+PAGE_SIZE)
 const active=visible.find(a=>a.id===filters.selected)??visible[0]
 const related=active?filtered.filter(a=>a.id!==active.id).sort((a,b)=>Number(b.category===active.category)-Number(a.category===active.category)).slice(0,4):[]
 useEffect(()=>{try{localStorage.setItem(STORAGE,JSON.stringify({...filters,selected:active?.id||''}))}catch{/* Optional preferences. */}},[filters,active?.id])
 useEffect(()=>{if(page!==null)rosterRef.current?.scrollTo({top:0})},[currentPage])
 function update(patch:Partial<Filters>){setFilters(prev=>({...prev,...patch,selected:''}));setPage(1);setMobileDetail(false)}
 function selectMission(id:string){update({mission:filters.mission===id?'':id,query:'',division:'All'})}
 function reset(){setFilters({...defaults});setPage(1);setMobileDetail(false)}
 function select(id:string){const index=filtered.findIndex(a=>a.id===id);if(index<0)return;setPage(Math.floor(index/PAGE_SIZE)+1);setFilters(prev=>({...prev,selected:id}));setMobileDetail(true);if(window.matchMedia('(max-width: 720px)').matches)requestAnimationFrame(()=>detailRef.current?.focus())}
 function back(){setMobileDetail(false);requestAnimationFrame(()=>selectedButton.current?.focus())}
 function goPage(n:number){setPage(n);setFilters(prev=>({...prev,selected:''}));setMobileDetail(false)}
 return <section className="wrap section ms-section" id="agents">
  <div className="ms-heading"><div className="eyebrow">Agent library</div><h2>A specialist for<br/><span className="sw-gradient-text">every challenge.</span></h2><p className="lede">Discover the right expertise, explore specialist profiles and build your AI workflow around the tools you already love.</p></div>
  <div className="ms-stats"><div><strong>{agents.length}</strong><span>Specialists</span></div><div><strong>{divisions.length}</strong><span>Divisions</span></div><div><strong>17</strong><span>Integrations</span></div></div>
  <div className="ms-banner"><AgentMascot agentId="engineering/engineering-ai-engineer.md" fallbackIcon="✦" category="Engineering"/><div><h3>What are you building today?</h3><p>Choose your mission and discover specialists that fit your goals.</p></div><span className="ms-spark" aria-hidden="true">✦</span></div>
  <div className="ms-mission-head"><h3>Explore by mission</h3><button type="button" className="ms-text-button" onClick={reset}>Browse all specialists ↗</button></div>
  <div className="ms-missions" role="group" aria-label="Choose a mission">{missions.map((m,i)=><button key={m.id} type="button" className="ms-mission" style={{'--mission-color':'var(--ui-mission-'+(i+1)+')'} as CSSProperties} aria-pressed={filters.mission===m.id} onClick={()=>selectMission(m.id)}><span className="ms-mission-icon" aria-hidden="true">{m.icon}</span><span><strong>{m.title}</strong><small>{m.subtitle}</small></span></button>)}</div>
  <div className="ms-toolbar"><label className="ms-search"><span aria-hidden="true">⌕</span><span className="sr-only">Search all specialist fields</span><input type="search" maxLength={300} placeholder="Search agents, skills or tasks…" value={filters.query} onChange={e=>update({query:e.target.value})}/></label>
  <label className="ms-select"><span className="sr-only">Filter by division</span><select value={filters.division} onChange={e=>update({division:e.target.value})}><option value="All">All divisions</option>{divisions.map(d=><option key={d.name} value={d.name}>{d.name}</option>)}</select></label>
  <label className="ms-select"><span className="sr-only">Sort specialists</span><select value={filters.sort} onChange={e=>update({sort:e.target.value==='name'?'name':'source'})}><option value="source">Library order</option><option value="name">Name A–Z</option></select></label>
  <button type="button" className="ms-mascot-filter" aria-pressed={filters.mascots} onClick={()=>update({mascots:!filters.mascots})}>✦ Mascots ({illustratedCount})</button></div>
  <div className="ms-context"><span>{mission?'Active mission:':'Browsing all specialists'}</span>{mission&&<button type="button" onClick={()=>update({mission:''})} aria-label={'Remove mission '+mission.title}>{mission.title} ×</button>}{filters.division!=='All'&&<button type="button" onClick={()=>update({division:'All'})} aria-label={'Remove division '+filters.division}>{filters.division} ×</button>}{filters.mascots&&<button type="button" onClick={()=>update({mascots:false})}>Mascots only ×</button>}<button type="button" className="ms-reset" onClick={reset}>Reset filters</button></div>
  <div className={'ms-workbench'+(mobileDetail?' ms-mobile-detail':'')}><div className="ms-windowbar"><span className="ms-dots" aria-hidden="true"><i/><i/><i/></span><strong>Mission Studio</strong><span>Specialist workbench</span></div>
   <div className="ms-workspace"><aside className="ms-roster" aria-label="Matching specialists"><div className="ms-roster-head"><h3>{mission?'Suggested specialists':'All specialists'}</h3><p role="status">{filtered.length?('Showing '+(offset+1)+'–'+(offset+visible.length)+' of '+filtered.length+' profiles'):'No matching profiles'}</p></div>
   <div className="ms-roster-list" ref={rosterRef}>{visible.map(a=><button type="button" key={a.id} ref={a.id===active?.id?selectedButton:undefined} className="ms-roster-item" aria-pressed={a.id===active?.id} onClick={()=>select(a.id)}><AgentMascot key={a.id} agentId={a.id} fallbackIcon={a.icon} category={a.category}/><span className="ms-roster-copy"><strong>{a.name}</strong><small>{a.category}</small></span><span className="ms-chevron" aria-hidden="true">›</span></button>)}{!visible.length&&<div className="ms-empty"><p>Try a different mission or clear the filters.</p><button type="button" className="button secondary small" onClick={reset}>Clear filters</button></div>}</div>
   {pages>1&&<nav className="ms-pages" aria-label="Specialist pages"><button type="button" disabled={currentPage===1} onClick={()=>goPage(currentPage-1)} aria-label="Previous specialist page">←</button><span>{currentPage} / {pages}</span><button type="button" disabled={currentPage===pages} onClick={()=>goPage(currentPage+1)} aria-label="Next specialist page">→</button></nav>}</aside>
   <div className="ms-detail" ref={detailRef} tabIndex={-1} aria-label="Selected specialist"><button className="ms-mobile-back" type="button" onClick={back}>← Back to specialists</button>{active?<Profile key={active.id} agent={active} related={related} onSelect={select}/>:<div className="ms-empty"><h3>No matching specialists</h3><p>Change your search or remove a filter to continue.</p></div>}</div></div>
   <div className="ms-windowfoot"><span>● Local-first · Your tools, your control</span><span>Deployment preview only</span></div>
  </div>
  <p className="ms-provenance">Mission suggestions are curated groups, not automatic AI recommendations. Catalog snapshot: <a href={'https://github.com/'+catalogSource.repository+'/blob/'+catalogSource.revision+'/README.md#browse-the-library'} target="_blank" rel="noopener noreferrer">upstream library ↗</a> (repository access required) · <a href={import.meta.env.BASE_URL+'catalog-license.txt'} target="_blank" rel="noopener noreferrer">MIT license &amp; attribution</a>. Full Markdown files remain in the source repository.</p>
 </section>
}
