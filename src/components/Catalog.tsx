import { useState } from 'react'
import { agents, type Agent } from '../data/agents'

const categories = ['All','Engineering','Design','Testing'] as const
type Category = typeof categories[number]

export function Catalog({ onPreview }: { onPreview: (agent: Agent) => void }) {
 const [category, setCategory] = useState<Category>('All')
 const [query,setQuery]=useState('')
 const visible=agents.filter(agent=>(category==='All'||agent.category===category)&&[agent.name,agent.summary,agent.category].some(value=>value.toLowerCase().includes(query.trim().toLowerCase())))
 return (
 <section className="section catalog-section" id="agents"><div className="wrap">
  <div className="catalog-head reveal"><div><div className="eyebrow">Agent library</div><h2>A specialist for every challenge.</h2><p className="lede">Explore a selection of profiles from the catalog. Each has a distinct mission and practical operating guidance.</p></div></div>
  <div className="catalog-controls"><div className="filters" role="group" aria-label="Filter sample agents">{categories.map(item=><button key={item} className="filter" aria-pressed={category===item} onClick={()=>setCategory(item)}>{item}</button>)}</div><label className="catalog-search"><span className="sr-only">Search sample agents</span><input type="search" placeholder="Search agents…" value={query} onChange={e=>setQuery(e.target.value)} /></label></div>
  <div className="agents" aria-label="Sample agents">{visible.map(agent=><button key={agent.name} className="agent-card" onClick={()=>onPreview(agent)}><span className="avatar" aria-hidden="true">{agent.icon}</span><h3>{agent.name}</h3><p>{agent.summary}</p><span className="chip">{agent.category}</span></button>)}</div>
  <p className="micro" role="status">{visible.length===0?'No matching sample agents. Try another search.':visible.length+' sample profiles shown'}</p>
  <div className="metrics reveal"><div><strong>18</strong><p>Catalog divisions</p></div><div><strong>17</strong><p>Registered tool integrations</p></div><div><strong>4</strong><p>Multi-agent runbooks</p></div></div><p className="micro">Catalog snapshot figures. Desktop renderer coverage varies by tool.</p>
 </div></section>
 )
}
