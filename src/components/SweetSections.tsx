import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'

const features = [
  {
    "title": "Find the right specialist.",
    "body": "Browse focused instructions with clear responsibilities, workflows and deliverables. Inspect and adapt the source before using it."
  },
  {
    "title": "Deploy across your tools.",
    "body": "Convert canonical profiles into compatible instruction formats. Keep your preferred coding environment, not another runtime."
  },
  {
    "title": "Build teams, not just prompts.",
    "body": "Group profiles around a project or a repeatable workflow. Use team presets and runbooks to define how specialists contribute."
  },
  {
    "title": "Stay in control of changes.",
    "body": "Track managed installs, spot drift, and review differences before replacing locally modified instructions."
  }
]
const steps = [
  {
    "label": "01 / DISCOVER",
    "title": "Choose your agent.",
    "body": "Find a profile by specialty. Review its specialty and use case, then inspect the source instructions if you have repository access."
  },
  {
    "label": "02 / DEPLOY",
    "title": "Choose your tools.",
    "body": "Render compatible files into supported user or project locations."
  },
  {
    "label": "03 / MAINTAIN",
    "title": "Keep it aligned.",
    "body": "Track source and rendered hashes, review differences, and preserve changes before updates."
  }
]
const checks = [
  "Inspectable Markdown source profiles",
  "Local installation ledger and reconciliation",
  "No mandatory account for core desktop features",
  "Review before overwriting modified files"
]
const faqs = [
  {
    "q": "Is Agenium an AI model or an agent runtime?",
    "a": "No. Agenium manages instruction profiles for compatible external tools. Those tools execute their own agents."
  },
  {
    "q": "Can I use it with Cursor, Claude Code or Codex?",
    "a": "Yes. The catalog provides compatible instructions for these tools, and the desktop app includes deterministic renderers. Installation scope and support differ by tool."
  },
  {
    "q": "Does it replace my existing development environment?",
    "a": "No. The goal is to organize and maintain agent instructions while letting you keep your existing editor, CLI and workflow."
  },
  {
    "q": "Where can I download the desktop app?",
    "a": "See Downloads for verified public previews when published, or temporary private candidate builds for authorized collaborators. The desktop guide explains source builds and preview limitations."
  },
  {
    "q": "Is the project open source?",
    "a": "The existing catalog and app source projects carry MIT license notices. The website source is public. The catalog and desktop application remain private pending independent release decisions."
  }
]
const phrases = ['Big ideas.\nBrilliant\nagents.','Less work.\nMore\nmagic.','Think big.\nBuild with\nAI.','Your ideas.\nYour AI\nteam.','Dream it.\nBuild it.\nDeploy it.','More than\nprompts.\nPossibilities.']
const roles = [
  {file:'frontend-developer',label:'Engineering'},
  {file:'ui-designer',label:'Design'},
  {file:'ai-engineer',label:'AI'},
  {file:'software-architect',label:'Architecture'},
  {file:'test-automation-engineer',label:'Quality'}
]
const featureTabs = ['Discover agents','Deploy anywhere','Assemble teams','Manage changes']
const colors = ['var(--ui-role-1)','var(--ui-role-2)','var(--ui-role-3)','var(--ui-role-4)']
const icons = ['✳','↗','◎','✓']
const tools = ['✳ Claude Code','◈ Cursor','⌘ Codex','✦ Gemini CLI','◉ GitHub Copilot','▱ OpenCode']
function Mascot({file,className='',eager=false}:{file:string;className?:string;eager?:boolean}){
  return <img className={'sw-mascot '+className} src={import.meta.env.BASE_URL+'mascots/'+file+'.svg'} alt="" width={240} height={240} loading={eager?'eager':'lazy'} decoding="async"/>
}
function SectionTitle({label,first,last,description,center=false}:{label:string;first:string;last:string;description?:string;center?:boolean}){
 return <div className={'sw-heading'+(center?' sw-centered':'')}><div className="eyebrow">{label}</div><h2>{first} <span className="sw-gradient-text">{last}</span></h2>{description&&<p className="lede">{description}</p>}</div>
}
function Shapes(){return <div className="sw-shapes" aria-hidden="true"><i/><i/><i/><i/></div>}
function Dots(){return <span className="sw-dots" aria-hidden="true"><i/><i/><i/></span>}

export function SweetHero({onPreview}:{onPreview:()=>void}){
 const [motion,setMotion]=useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
 const [paused,setPaused]=useState(false)
 const [headline,setHeadline]=useState({index:0,text:phrases[0]})
 useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>setMotion(!media.matches);media.addEventListener('change',sync);return()=>media.removeEventListener('change',sync)},[])
 useEffect(()=>{
  if(!motion){setHeadline({index:0,text:phrases[0]});return}
  if(paused)return
  let index=0,pos=phrases[0].length,deleting=true
  let timer:ReturnType<typeof setTimeout>
  const tick=()=>{
   if(document.hidden){timer=setTimeout(tick,500);return}
   pos+=deleting?-1:1
   setHeadline({index,text:phrases[index].slice(0,Math.max(0,pos))})
   if(deleting&&pos<=0){index=(index+1)%phrases.length;deleting=false;timer=setTimeout(tick,280)}
   else if(!deleting&&pos>=phrases[index].length){deleting=true;timer=setTimeout(tick,2600)}
   else timer=setTimeout(tick,deleting?28:55)
  }
  setHeadline({index:0,text:phrases[0]})
  timer=setTimeout(tick,2500)
  return()=>clearTimeout(timer)
 },[motion,paused])
 return <section className="wrap sw-hero" id="top">
  <div className="sw-orbit-hero"><Shapes/><div className="sw-hero-copy">
   <div className="sw-hero-kicker"><span aria-hidden="true">✦</span> Your AI workspace</div>
   <h1><span className="sr-only">Big ideas. Brilliant agents.</span><span className="sw-type" aria-hidden="true">{headline.text}{motion&&!paused&&<i className="sw-cursor"/>}</span></h1>
   <p>Discover the right specialists, assemble extraordinary teams, and make AI agents work your way.</p>
   <div className="actions"><a className="button primary" href="#agents">Explore agents ↗</a><a className="button secondary" href="#downloads">CLI &amp; desktop ↗</a></div>
   <div className="sw-type-controls"><div className="sw-indicators" aria-hidden="true">{phrases.map((_,i)=><i key={i} className={headline.index===i?'active':''}/>)}</div>{motion&&<button type="button" className="sw-pause" onClick={()=>setPaused(p=>!p)} aria-label={paused?'Resume rotating headlines':'Pause rotating headlines'}>{paused?'▶':'Ⅱ'}</button>}</div>
  </div><div className="sw-orbit" aria-hidden="true"><i className="sw-ring sw-ring-outer"/><i className="sw-ring"/><i className="sw-ring sw-ring-inner"/><Mascot file="ai-engineer" className="sw-orbit-main" eager/><Mascot file="frontend-developer" className="sw-satellite sw-s1" eager/><Mascot file="software-architect" className="sw-satellite sw-s2" eager/><Mascot file="test-automation-engineer" className="sw-satellite sw-s3" eager/><span className="sw-star sw-star1">✦</span><span className="sw-star sw-star2">✧</span></div></div>
  <div className="trust"><p>Designed for the tools developers already use</p><div className="tools">{tools.map(t=><span key={t}>{t}</span>)}</div><p className="micro">Local-first by design · Built for developers · MIT-licensed source projects</p><button type="button" className="sw-text-action" onClick={onPreview}>Preview deployment ↗</button></div>
 </section>
}
function FeatureArt({index}:{index:number}){
 return <div className="sw-art" style={{'--art-color':colors[index]} as CSSProperties}><Shapes/>
 {index===0?<div className="sw-demo-window"><strong>Your agent catalog</strong>{['Frontend Developer','Backend Architect','AI Engineer'].map((name,i)=><div className="sw-demo-row" key={name}><span className="sw-demo-icon" style={{background:colors[i]}}>{icons[i]}</span><span>{name}</span><small>Profile ↗</small></div>)}</div>:
 index===1?<div className="sw-render"><div className="sw-file"><b>⌘</b><small>agent.md</small></div><span aria-hidden="true">→</span><div className="sw-destinations">{['.claude/agents/','.cursor/rules/','.codex/agents/'].map(x=><div key={x}>{x}</div>)}</div></div>:
 index===2?<div className="sw-art-team">{[roles[1],roles[0],roles[4]].map((r,i)=><div key={r.file}><Mascot file={r.file}/><span>{['Design','Engineering','Testing'][i]}</span></div>)}</div>:
 <div className="sw-demo-window"><strong>Installation health</strong>{['Claude Code · AI Engineer','Cursor · Frontend','Codex · Reviewer'].map((x,i)=><div className="sw-demo-row" key={x}><span>{x}</span><small className="sw-status" style={{background:['#39745B','#94601C','var(--ui-role-1)'][i]}}>{['✓ Current','↑ Outdated','~ Modified'][i]}</small></div>)}<code>Source hash → rendered hash → disk</code></div>}
 </div>
}
export function SweetFeatures(){
 const [active,setActive]=useState(0)
 return <section className="wrap section sw-section" id="platform"><SectionTitle label="The platform" first="Less setup." last="More building." description="Agent instructions shouldn't be scattered across tools and projects. Give them a home, a lifecycle and a clear path from source to installation."/>
 <div className="sw-studio"><div className="sw-windowbar"><Dots/><strong>Agenium · Platform explorer</strong><span>Interactive demo</span></div><div className="sw-studio-body"><div className="sw-studio-tabs" role="group" aria-label="Explore platform capabilities">{featureTabs.map((tab,i)=><button type="button" key={tab} aria-pressed={active===i} onClick={()=>setActive(i)}><span style={{background:colors[i]}} aria-hidden="true">{icons[i]}</span>{tab}<small aria-hidden="true">↗</small></button>)}</div><div className="sw-studio-pane" key={active} aria-live="polite"><FeatureArt index={active}/><div className="sw-pane-tag">0{active+1} / {featureTabs[active]}</div><h3>{features[active].title}</h3><p>{features[active].body}</p></div></div><div className="sw-windowfoot"><span>● Local-first workspace</span><span>Source → Installation → Maintenance</span></div></div>
 </section>
}
function WorkflowArt({index}:{index:number}){
 return <div className="sw-pipeline-art" style={{'--art-color':colors[index===2?3:index]} as CSSProperties}><Shapes/>{index===0?<div className="sw-discover"><Mascot file="ai-engineer"/><span aria-hidden="true">⌕</span></div>:index===1?<div className="sw-render"><div className="sw-file"><b>⌘</b><small>agent.md</small></div><span>→</span><div className="sw-destinations">{['Claude','Cursor','Codex'].map(x=><div key={x}>{x}</div>)}</div></div>:<svg className="sw-shield" viewBox="0 0 160 150" aria-hidden="true"><circle cx="80" cy="75" r="65" stroke="#FFFFFF70" strokeDasharray="4 6" fill="none"/><path d="M80 21 122 36v37c0 22-22 42-42 54-20-12-42-32-42-54V36Z" fill="var(--ui-deep)" stroke="#ffffff99" strokeWidth="2"/><path d="m60 76 15 15 28-35" stroke="var(--ui-pop-2)" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}</div>
}
export function SweetWorkflow(){return <section className="wrap section sw-section" id="workflow"><SectionTitle label="The workflow" first="From instruction" last="to installation." description="A simple, transparent lifecycle for the profiles you depend on."/><div className="sw-pipeline">{steps.map((s,i)=><article className="sw-pipeline-step" key={s.label}><WorkflowArt index={i}/><div className="sw-pane-tag">{s.label}</div><h3>{s.title}</h3><p>{s.body}</p></article>)}</div><div className="sw-pipeline-footer"><span>Source</span><div className="sw-progress"/><span>Installed &amp; aligned</span></div></section>}
export function SweetPrivacy(){return <section className="wrap section sw-section"><SectionTitle label="Local-first" first="Your tools." last="Your instructions." description="Designed around transparent files and local deployment, without requiring a new execution environment." center/><div className="sw-control-orbit"><svg className="sw-orbit-lines" viewBox="0 0 900 360" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="450" cy="180" rx="310" ry="125" fill="none" stroke="var(--ui-dock-1)" strokeOpacity=".5" strokeDasharray="5 8"/><ellipse cx="450" cy="180" rx="190" ry="90" fill="none" stroke="var(--ui-dock-2)" strokeOpacity=".4" strokeDasharray="4 7"/><path d="M140 80 450 180 760 80M140 280 450 180 760 280" stroke="var(--ui-dock-1)" strokeOpacity=".5" strokeDasharray="5 8" fill="none"/></svg><div className="sw-control-center"><Mascot file="code-reviewer"/><span className="sw-control-shield" aria-hidden="true">✓</span></div>{checks.map((x,i)=><div className={'sw-control-card sw-control-'+i} key={x}><span style={{background:colors[i]}} aria-hidden="true">{['▤','▥','⌘','✓'][i]}</span><h3>{x}</h3></div>)}</div><p className="sw-centered sw-local-caption">● Your workspace. Your control.</p></section>}
export function SweetFAQ(){const [active,setActive]=useState<number|null>(0);return <section className="wrap section sw-section sw-faq-layout" id="faq"><div className="sw-faq-guide"><SectionTitle label="Meet your guide" first="Frequently asked" last="questions." description="Get to know Agenium, one answer at a time."/><div className="sw-faq-mascot"><Mascot file="ai-engineer"/><span aria-hidden="true">?</span></div><div className="sw-speech">✦ Hi! Let's clear things up.</div></div><div className="sw-faq-list">{faqs.map((f,i)=><article key={f.q} className={'sw-faq-item'+(active===i?' open':'')}><h3><button type="button" id={'sweet-question-'+i} aria-expanded={active===i} aria-controls={'sweet-answer-'+i} onClick={()=>setActive(active===i?null:i)}><i style={{background:colors[i%4]}}/><span>{f.q}</span><b aria-hidden="true">+</b></button></h3><div id={'sweet-answer-'+i} aria-labelledby={'sweet-question-'+i} aria-hidden={active!==i} className="sw-answer-grid"><div><div className="sw-answer"><strong>✦ AGENIUM</strong><p>{f.a}</p></div></div></div></article>)}</div></section>}
export function SweetClosing(){return <section className="wrap section sw-section sw-team-closing"><SectionTitle label="Your specialists are ready" first="Build with the" last="right agents." description="One place to discover profiles, organize your team, and make your AI workflows more repeatable." center/><div className="sw-team-lineup">{roles.map((r,i)=><div key={r.file} style={{'--delay':(-i*.7)+'s'} as CSSProperties}><Mascot file={r.file}/><span>{r.label}</span></div>)}</div><div className="sw-teamline"/><div className="actions"><a className="button primary" href="#agents">Explore the catalog ↗</a><a className="button secondary" href="https://github.com/Agenium-Studio" target="_blank" rel="noopener noreferrer">Visit GitHub ↗</a></div><p className="sw-local-caption">● Your tools. Your team. Your workflow.</p></section>}
const dockLinks=[{label:'Docs',href:'#docs',icon:'help'},{label:'Downloads',href:'#downloads',icon:'grid'},{label:'Platform',href:'#platform',icon:'grid'},{label:'Agents',href:'#agents',icon:'bot'},{label:'FAQ',href:'#faq',icon:'help'},{label:'GitHub ↗',href:'https://github.com/Agenium-Studio',icon:'github'}]
function DockIcon({icon}:{icon:string}){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon==='grid'?<><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>:icon==='bot'?<><rect x="3" y="6" width="18" height="15" rx="6"/><path d="M12 3v3M1 12v4m22-4v4m-13 2h4"/><circle cx="8" cy="12" r="1"/><circle cx="16" cy="12" r="1"/></>:icon==='help'?<><path d="M20 11a8 8 0 0 1-8 8H4l2-4A8 8 0 1 1 20 11Z"/><path d="M9 8a3 3 0 1 1 4 3c-1 1-1 1-1 3"/><circle cx="12" cy="16" r=".5"/></>:<path d="M9 21c-4 1-4-2-6-2m12 3v-3.5c0-1 .1-1.4-.5-2 3.5-.4 7-1.7 7-6.5a5 5 0 0 0-1.5-3.5 4.8 4.8 0 0 0-.1-3.5S18.5 2.5 16 4a13 13 0 0 0-8 0C5.5 2.5 4 3 4 3a5 5 0 0 0-.1 3.5A5 5 0 0 0 2.5 10c0 4.8 3.5 6.1 7 6.5-.6.6-.5 1.2-.5 2V22"/>}</svg>}
export function SweetFooter(){return <footer className="footer sw-footer"><div className="wrap"><div className="sw-dock-head"><div><a className="brand" href="#top"><span className="mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M5 25 16 5 27 25M10 17h12" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg></span>Agenium Studio</a><p>Built for developers.<br/>Powered by brilliant ideas.</p></div><Mascot file="ai-engineer"/></div><nav className="sw-dock" aria-label="Footer navigation">{dockLinks.map((link,i)=><a key={link.label} href={link.href} {...(link.icon==='github'?{target:'_blank',rel:'noopener noreferrer'}:{})}><span className="sw-dock-icon" style={{'--dock-color':['var(--ui-dock-1)','var(--ui-dock-2)','var(--ui-dock-3)','var(--ui-dock-4)'][i%4]} as CSSProperties}><DockIcon icon={link.icon}/></span>{link.label}</a>)}</nav><div className="sw-teamline sw-progress"/><div className="sw-dock-bottom"><p className="footnote">© 2026 Agenium Studio. Independent project; not affiliated with the AI tool providers named on this site.</p><a href="#top" className="sw-back-top">Back to top <span aria-hidden="true">↑</span></a></div></div></footer>}
