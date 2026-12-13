import { useMemo, useState } from 'react'
import { agents, divisions, catalogSource, type Agent } from '../data/agents'
import { mascotFor } from '../data/mascots'
import { AgentMascot } from './AgentMascot'

const PAGE_SIZE = 18
export function Catalog({ onPreview }: { onPreview: (agent: Agent) => void }) {
 const [category, setCategory] = useState('All')
 const [query,setQuery]=useState('')
 const [sort,setSort]=useState('source')
 const [page,setPage]=useState(1)
 const [illustratedOnly,setIllustratedOnly]=useState(false)
 const illustratedCount=agents.filter(agent=>mascotFor(agent.id)).length
 const matches=useMemo(()=>{
  const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const results=agents.filter(agent=>{
   const text=[agent.name,agent.summary,agent.description,agent.category,agent.subgroup??''].join(' ').toLowerCase()
   return (!illustratedOnly||Boolean(mascotFor(agent.id)))&&terms.every(term=>text.includes(term))
  })
  return results
 },[query,illustratedOnly])
 const counts=useMemo(()=>{const result=new Map<string,number>();for(const agent of matches)result.set(agent.category,(result.get(agent.category)??0)+1);return result},[matches])
 const filtered=useMemo(()=>{
  const list=matches.filter(agent=>category==='All'||agent.category===category)
  return sort==='name'?[...list].sort((a,b)=>a.name.localeCompare(b.name)):list
 },[matches,category,sort])
 const pageCount=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE))
 const currentPage=Math.min(page,pageCount)
 const offset=(currentPage-1)*PAGE_SIZE
 const visible=filtered.slice(offset,offset+PAGE_SIZE)
 const activeDivision=divisions.find(d=>d.name===category)
 function reset(){setCategory('All');setQuery('');setSort('source');setPage(1);setIllustratedOnly(false)}
 return <section className="section catalog-section" id="agents"><div className="wrap">
  <div className="catalog-head reveal"><div><div className="eyebrow">Agent library</div><h2>A specialist for every challenge.</h2><p className="lede">Browse all {agents.length} specialists across {divisions.length} divisions. Find the right profile by specialty, use case, or discipline.</p></div></div>
  <div className="library-stats"><div><strong>{agents.length}</strong><span>Agent profiles</span></div><div><strong>{divisions.length}</strong><span>Divisions</span></div><div><strong>17</strong><span>Registered integrations</span></div></div>
  <div className="library-toolbar">
   <label className="library-search"><span aria-hidden="true">⌕</span><span className="sr-only">Search all agents</span><input type="search" placeholder="Search agents, skills or use cases…" value={query} onChange={e=>{setQuery(e.target.value);setPage(1)}}/></label>
   <button type="button" className="library-mascot-filter" aria-pressed={illustratedOnly} onClick={()=>{setIllustratedOnly(value=>!value);setPage(1)}}><span aria-hidden="true">✦</span> Mascots <span className="library-mascot-count">{illustratedCount}</span></button>
   <label className="library-sort"><span className="sr-only">Sort agents</span><select value={sort} onChange={e=>{setSort(e.target.value);setPage(1)}}><option value="source">Library order</option><option value="name">Name A–Z</option></select></label>
  </div>
  <div className="library-layout">
   <aside className="library-sidebar" aria-label="Agent divisions">
    <div className="library-sidebar-head"><strong>Divisions</strong><button type="button" className="library-reset" onClick={reset}>Reset</button></div>
    <div className="library-divisions" role="group" aria-label="Filter by division">
     <button className="library-division" aria-pressed={category==='All'} onClick={()=>{setCategory('All');setPage(1)}}><span aria-hidden="true">✳</span><span>All agents</span><span>{matches.length}</span></button>
     {divisions.map(division=><button key={division.name} className="library-division" aria-pressed={category===division.name} onClick={()=>{setCategory(division.name);setPage(1)}}><span aria-hidden="true">{division.icon}</span><span>{division.name}</span><span>{counts.get(division.name)??0}</span></button>)}
    </div>
   </aside>
   <div className="library-results">
    <div className="library-results-head"><div><h3>{activeDivision?.name??'All agents'}</h3><p role="status">{filtered.length?('Showing '+(offset+1)+'–'+(offset+visible.length)+' of '+filtered.length+' agents'):'No matching agents'}</p></div><span className="chip">Full catalog</span></div>
    {visible.length>0?<div className="agents library-grid" aria-label="Agent profiles">{visible.map(agent=><button type="button" key={agent.id} className="agent-card library-card" onClick={()=>onPreview(agent)}>
     <AgentMascot agentId={agent.id} fallbackIcon={agent.icon} category={agent.category}/>
     <div className="library-card-body">
       <div className="library-card-top"><span className="library-category"><span className="library-category-dot" aria-hidden="true"/>{agent.category}</span>{mascotFor(agent.id)&&<span className="library-art-label" aria-hidden="true">✦ Mascot</span>}</div>
       <h3>{agent.name}</h3><p>{agent.summary}</p>{agent.subgroup&&<small className="library-subgroup">{agent.subgroup}</small>}
     </div>
     <div className="library-card-link"><span>View profile</span><span className="library-card-arrow" aria-hidden="true">↗</span></div>
    </button>)}</div>:<div className="library-empty"><h3>No matching profiles</h3><p>Try a different specialty or select another division.</p><button className="button secondary" onClick={reset}>Clear filters</button></div>}
    {pageCount>1&&<nav className="library-pagination" aria-label="Catalog pages"><button className="button secondary small" disabled={currentPage===1} onClick={()=>setPage(currentPage-1)}>← Previous</button><span>Page {currentPage} of {pageCount}</span><button className="button secondary small" disabled={currentPage===pageCount} onClick={()=>setPage(currentPage+1)}>Next →</button></nav>}
   </div>
  </div>
  <p className="library-provenance">Catalog snapshot: <a href={'https://github.com/'+catalogSource.repository+'/blob/'+catalogSource.revision+'/README.md#browse-the-library'} target="_blank" rel="noopener noreferrer">upstream library ↗</a> (repository access required) · <a href={import.meta.env.BASE_URL+'catalog-license.txt'} target="_blank" rel="noopener noreferrer">MIT license &amp; attribution</a>. The complete discovery index is available here; full Markdown instruction files remain in the source repository.</p>
 </div></section>
}
