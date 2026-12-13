import { useEffect, useRef, useState } from 'react'
import type { Theme } from '../hooks/useTheme'
import type { Palette } from '../data/palettes'
import { ThemeToggle } from './ThemeToggle'

const navItems=[{id:'platform',label:'Platform'},{id:'agents',label:'Agents'},{id:'workflow',label:'How it works'},{id:'downloads',label:'Downloads'},{id:'faq',label:'FAQ'},{id:'docs',label:'Docs'}] as const

export function Header({theme,onThemeChange,palette,onPaletteChange}:{theme:Theme;onThemeChange:(theme:Theme)=>void;palette:Palette;onPaletteChange:(palette:Palette)=>void}) {
 const [menuOpen,setMenuOpen]=useState(false)
 const [scrolled,setScrolled]=useState(false)
 const [active,setActive]=useState('')
 const root=useRef<HTMLElement>(null)
 const menuButton=useRef<HTMLButtonElement>(null)
 useEffect(()=>{
  let frame=0
  const update=()=>{
   frame=0
   const y=Math.max(0,window.scrollY)
   const max=Math.max(0,document.documentElement.scrollHeight-window.innerHeight)
   root.current?.style.setProperty('--read-progress',String(max?Math.min(1,y/max):0))
   setScrolled(prev=>prev?y>16:y>32)
   const threshold=(root.current?.getBoundingClientRect().bottom??88)+44
   let section=''
   for(const item of navItems){
    const target=document.getElementById(item.id)
    if(target&&target.getBoundingClientRect().top<=threshold)section=item.id
   }
   setActive(window.location.hash.startsWith('#docs')?'docs':section)
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)}
  update()
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',schedule)
  window.addEventListener('hashchange',schedule)
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):null
  const main=document.getElementById('main')
  if(main)observer?.observe(main)
  return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);window.removeEventListener('hashchange',schedule);observer?.disconnect();if(frame)cancelAnimationFrame(frame)}
 },[])
 useEffect(()=>{
  if(!menuOpen)return
  const outside=(e:PointerEvent)=>{if(e.target instanceof Node&&!root.current?.contains(e.target))setMenuOpen(false)}
  const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'&&!e.defaultPrevented){setMenuOpen(false);menuButton.current?.focus()}}
  const media=window.matchMedia('(min-width: 961px)')
  const resize=()=>{if(media.matches)setMenuOpen(false)}
  document.addEventListener('pointerdown',outside)
  document.addEventListener('keydown',escape)
  media.addEventListener('change',resize)
  return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);media.removeEventListener('change',resize)}
 },[menuOpen])
 return <header ref={root} className={'header orbit-header'+(scrolled?' is-scrolled':'')+(menuOpen?' is-menu-open':'')}><div className="wrap nav">
  <a className="brand" href="#top" aria-label="Agenium Studio home" onClick={()=>setMenuOpen(false)}><span className="mark"><svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M5 25 16 5 27 25M10 17h12" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg></span>Agenium Studio</a>
  <nav className={menuOpen?'navlinks open':'navlinks'} id="navlinks" aria-label="Main navigation">{navItems.map(item=><a key={item.id} href={'#'+item.id} aria-current={active===item.id?'location':undefined} onClick={()=>setMenuOpen(false)}>{item.label}</a>)}</nav>
  <div className="navright"><ThemeToggle theme={theme} onChange={onThemeChange} palette={palette} onPaletteChange={onPaletteChange}/><a className="button primary small orbit-nav-cta" href="#agents" onClick={()=>setMenuOpen(false)}>Explore agents <span aria-hidden="true">↗</span></a><button ref={menuButton} type="button" className="menu" id="menu" onClick={()=>setMenuOpen(open=>!open)} aria-label={menuOpen?'Close navigation':'Open navigation'} aria-expanded={menuOpen} aria-controls="navlinks"><span className="orbit-menu-glyph" aria-hidden="true"><i/><i/></span></button></div>
  <span className="orbit-reading-track" aria-hidden="true"><i/></span>
 </div></header>
}

export function Hero({onPreview}:{onPreview:()=>void}) {
  return (<section className="wrap hero" id="top">
<div className="eyebrow">A workspace for AI agent instructions</div>
<h1>Make AI agents<br />work <span>your way.</span></h1>
<p>Discover the right specialists, assemble your teams, and keep agent instructions consistent across the tools you already love.</p>
<div className="actions"><a className="button primary" href="#agents">Browse the agent library <span aria-hidden="true">↗</span></a><a className="button secondary" href="#workflow">See how it works <span aria-hidden="true">↓</span></a></div>
<p className="micro">Local-first by design · Built for developers · MIT-licensed source projects</p>
<div className="hero-visual"><span className="preview-label">Illustrative product preview</span>
<div className="window"><div className="winbar"><i></i><i></i><i></i><span>Agenium Agents — Workspace</span></div>
<div className="workspace"><aside className="sidebar" aria-hidden="true"><div className="side-title">Workspace</div><div className="side-item"><b>▦</b> Dashboard</div><div className="side-item active"><b>✳</b> Agents</div><div className="side-item"><b>⌘</b> Tools</div><div className="side-item"><b>◉</b> Teams</div><div className="side-item"><b>▱</b> Projects</div><div className="side-title">Local workspace</div><div className="side-item">◈ My project</div></aside>
<div className="mainpanel"><h3>Find your specialists.</h3><p>One catalog. Multiple tools. Your workflow.</p><div className="search">⌕   Search agent profiles</div>
<div className="demo-agent"><span className="avatar">⌘</span><div><strong>Frontend Developer</strong><small>Engineering · UI implementation</small></div><span className="status">Current</span></div>
<div className="demo-agent"><span className="avatar">◇</span><div><strong>Software Architect</strong><small>Engineering · System design</small></div><span className="status">Ready</span></div>
<div className="demo-agent"><span className="avatar">✦</span><div><strong>AI Engineer</strong><small>Engineering · AI integration</small></div><span className="status">Ready</span></div>
<div className="demo-agent"><span className="avatar">⊕</span><div><strong>Code Reviewer</strong><small>Engineering · Quality gates</small></div><span className="status">Current</span></div></div>
<aside className="detail"><span className="chip">Engineering</span><h3>Frontend Developer</h3><p>Build polished, performant interfaces with clear delivery standards.</p><div className="tool-line"><span>Claude Code</span><span>✓ Current</span></div><div className="tool-line"><span>Cursor</span><span>✓ Current</span></div><div className="tool-line"><span>Codex</span><span>Ready</span></div><button className="button primary" onClick={onPreview}>Preview deployment ↗</button></aside></div></div></div>
<div className="trust"><p>Designed for the tools developers already use</p><div className="tools"><span>✳ Claude Code</span><span>◈ Cursor</span><span>⌘ Codex</span><span>✦ Gemini CLI</span><span>◉ GitHub Copilot</span><span>▱ OpenCode</span></div></div>
</section>)
}

export function Features() { return (<section className="wrap section" id="platform"><div className="reveal"><div className="eyebrow">The platform</div><h2>Less setup. More building.</h2><p className="lede">Agent instructions shouldn't be scattered across tools and projects. Give them a home, a lifecycle and a clear path from source to installation.</p></div>
<div className="featuregrid">
<article className="feature reveal"><div className="gradient"><div className="mini"><div className="mini-title">Your agent catalog <span className="chip">Engineering</span></div><div className="mini-row"><span>✳ Frontend Developer</span><span>Profile</span></div><div className="mini-row"><span>◇ Backend Architect</span><span>Profile</span></div><div className="mini-row"><span>✦ AI Engineer</span><span>Profile</span></div></div></div><div className="feature-copy"><h3>Find the right specialist.</h3><p>Browse focused instructions with clear responsibilities, workflows and deliverables. Inspect and adapt the source before using it.</p></div></article>
<article className="feature reveal"><div className="gradient"><div className="mini"><div className="mini-title">One source. Multiple destinations.</div><div className="code"><b>agent.md</b> → render<br />├ .claude/agents/ <br />├ .cursor/rules/<br />└ .codex/agents/</div><div className="mini-row"><span>Deterministic rendering</span><span>✓</span></div></div></div><div className="feature-copy"><h3>Deploy across your tools.</h3><p>Convert canonical profiles into compatible instruction formats. Keep your preferred coding environment, not another runtime.</p></div></article>
<article className="feature reveal"><div className="gradient"><div className="mini"><div className="mini-title">Your project team</div><div className="flowrow"><div className="flowbox">Design</div><span>+</span><div className="flowbox">Engineering</div><span>+</span><div className="flowbox">Testing</div></div><div className="mini-row"><span>Startup MVP</span><span>Team preset</span></div><div className="mini-row"><span>Enterprise feature</span><span>Runbook</span></div></div></div><div className="feature-copy"><h3>Build teams, not just prompts.</h3><p>Group profiles around a project or a repeatable workflow. Use team presets and runbooks to define how specialists contribute.</p></div></article>
<article className="feature reveal"><div className="gradient"><div className="mini"><div className="mini-title">Installation health</div><div className="mini-row"><span>Claude Code · AI Engineer</span><span>✓ Current</span></div><div className="mini-row"><span>Cursor · Frontend</span><span>↑ Outdated</span></div><div className="mini-row"><span>Codex · Reviewer</span><span>~ Modified</span></div><div className="code">Source hash → rendered hash → disk</div></div></div><div className="feature-copy"><h3>Stay in control of changes.</h3><p>Track managed installs, spot drift, and review differences before replacing locally modified instructions.</p></div></article>
</div></section>) }
export function Workflow() { return (<section className="wrap section" id="workflow"><div className="reveal"><div className="eyebrow">The workflow</div><h2>From instruction to installation.</h2><p className="lede">A simple, transparent lifecycle for the profiles you depend on.</p></div><div className="steps"><article className="step reveal"><span>01 / DISCOVER</span><h3>Choose your agent.</h3><p>Find a profile by specialty. Review its specialty and use case, then inspect the source instructions if you have repository access.</p></article><article className="step reveal"><span>02 / DEPLOY</span><h3>Choose your tools.</h3><p>Render compatible files into supported user or project locations.</p></article><article className="step reveal"><span>03 / MAINTAIN</span><h3>Keep it aligned.</h3><p>Track source and rendered hashes, review differences, and preserve changes before updates.</p></article></div></section>) }
export function Privacy() { return (<section className="wrap"><div className="privacy reveal"><div><div className="eyebrow">Local-first</div><h2>Your tools.<br />Your instructions.</h2><p>Designed around transparent files and local deployment, without requiring a new execution environment.</p></div><div className="checks"><div className="check"><b>✓</b> Inspectable Markdown source profiles</div><div className="check"><b>✓</b> Local installation ledger and reconciliation</div><div className="check"><b>✓</b> No mandatory account for core desktop features</div><div className="check"><b>✓</b> Review before overwriting modified files</div></div></div></section>) }
export function FAQ() { return (<section className="wrap section" id="faq"><div className="faq reveal"><h2>Frequently asked questions</h2>
<details><summary>Is Agenium an AI model or an agent runtime?</summary><p>No. Agenium manages instruction profiles for compatible external tools. Those tools execute their own agents.</p></details>
<details><summary>Can I use it with Cursor, Claude Code or Codex?</summary><p>Yes. The catalog provides compatible instructions for these tools, and the desktop app includes deterministic renderers. Installation scope and support differ by tool.</p></details>
<details><summary>Does it replace my existing development environment?</summary><p>No. The goal is to organize and maintain agent instructions while letting you keep your existing editor, CLI and workflow.</p></details>
<details><summary>Where can I download the desktop app?</summary><p>Agenium Studio's independent release and distribution process is being established. This site does not offer an unverified installer or redirect to inherited release infrastructure.</p></details>
<details><summary>Is the project open source?</summary><p>The existing catalog and app source projects carry MIT license notices. The website source is public. The catalog and desktop application remain private pending independent release decisions.</p></details></div></section>) }
export function Closing() { return (<section className="wrap"><div className="closing gradient reveal"><h2>Build with the right agents.</h2><p>One place to discover profiles, organize your team, and make your AI workflows more repeatable.</p><div className="actions"><a className="button primary" href="#agents">Explore the catalog ↗</a><a className="button secondary" href="https://github.com/Agenium-Studio" target="_blank" rel="noopener noreferrer">Visit GitHub ↗</a></div></div></section>) }
export function Footer() { return (<footer className="footer"><div className="wrap"><div className="footrow"><a className="brand" href="#top"><span className="mark" aria-hidden="true">A</span>Agenium Studio</a><div className="footlinks"><a href="#platform">Platform</a><a href="#agents">Agents</a><a href="#faq">FAQ</a><a href="https://github.com/Agenium-Studio" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div><p className="footnote">© 2026 Agenium Studio. Independent project; not affiliated with the AI tool providers named on this site.</p></div></footer>) }
