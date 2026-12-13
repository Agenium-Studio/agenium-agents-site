import {useState} from 'react'
import {Header,Hero,Features,Workflow,Privacy,FAQ,Closing,Footer} from './components/Sections'
import {SweetHero,SweetFeatures,SweetWorkflow,SweetPrivacy,SweetFAQ,SweetClosing,SweetFooter} from './components/SweetSections'
import {Catalog} from './components/Catalog'
import {MissionStudio} from './components/MissionStudio'
import {AgentDialog} from './components/AgentDialog'
import {agents,type Agent} from './data/agents'
import {useTheme} from './hooks/useTheme'
import {useReveal} from './hooks/useReveal'

export default function App(){
 const {theme,setTheme,palette,setPalette}=useTheme()
 const [agent,setAgent]=useState<Agent|null>(null)
 useReveal()
 return <>
  <a className="skip" href="#main">Skip to content</a>
  <Header theme={theme} onThemeChange={setTheme} palette={palette} onPaletteChange={setPalette}/>
  <main id="main">{palette==='sweet'?<><SweetHero onPreview={()=>setAgent(agents.find(agent=>agent.id==='engineering/engineering-frontend-developer.md')??agents[0])}/><SweetFeatures/></>:<><Hero onPreview={()=>setAgent(agents.find(agent=>agent.id==='engineering/engineering-frontend-developer.md')??agents[0])}/><Features/></>}{palette==='sweet'?<MissionStudio/>:<Catalog onPreview={setAgent}/>}{palette==='sweet'?<><SweetWorkflow/><SweetPrivacy/><SweetFAQ/><SweetClosing/></>:<><Workflow/><Privacy/><FAQ/><Closing/></>}</main>
  {palette==='sweet'?<SweetFooter/>:<Footer/>}
  {agent&&<AgentDialog key={agent.id} agent={agent} onClose={()=>setAgent(null)}/>}
 </>
}
