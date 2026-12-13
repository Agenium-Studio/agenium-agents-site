import {useEffect,useState} from 'react'
import {Header} from './components/Sections'
import {SweetHero,SweetFeatures,SweetWorkflow,SweetPrivacy,SweetFAQ,SweetClosing,SweetFooter} from './components/SweetSections'
import {MissionStudio} from './components/MissionStudio'
import {AgentDialog} from './components/AgentDialog'
import {agents,type Agent} from './data/agents'
import {useTheme} from './hooks/useTheme'
import {useReveal} from './hooks/useReveal'
import {Docs,Ecosystem} from './components/Ecosystem'

export default function App(){
 const {theme,setTheme,palette,setPalette}=useTheme()
 const [agent,setAgent]=useState<Agent|null>(null)
 const [hash,setHash]=useState(window.location.hash)
 const docs=hash==='#docs'||hash.startsWith('#docs/')
 useEffect(()=>{const change=()=>setHash(window.location.hash);window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[])
 useEffect(()=>{if(docs){window.scrollTo(0,0);return}if(hash==='#top'||!hash){window.scrollTo(0,0);return}if(hash){const id=hash.slice(1);const frame=requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView());return()=>cancelAnimationFrame(frame)}},[hash,docs])
 useReveal(docs)
 return <>
  <a className="skip" href="#main">Skip to content</a>
  <Header theme={theme} onThemeChange={setTheme} palette={palette} onPaletteChange={setPalette}/>
  <main id="main">{docs?<Docs slug={hash.split("/")[1]??"overview"}/>:<><SweetHero onPreview={()=>setAgent(agents.find(agent=>agent.id==='engineering/engineering-frontend-developer.md')??agents[0])}/><SweetFeatures/><MissionStudio/><SweetWorkflow/><Ecosystem/><SweetPrivacy/><SweetFAQ/><SweetClosing/></>}</main>
  <SweetFooter/>
  {agent&&<AgentDialog key={agent.id} agent={agent} onClose={()=>setAgent(null)}/>}
 </>
}
