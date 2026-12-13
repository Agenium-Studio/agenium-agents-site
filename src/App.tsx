import {useState} from 'react'
import {Header} from './components/Sections'
import {SweetHero,SweetFeatures,SweetWorkflow,SweetPrivacy,SweetFAQ,SweetClosing,SweetFooter} from './components/SweetSections'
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
  <main id="main"><SweetHero onPreview={()=>setAgent(agents.find(agent=>agent.id==='engineering/engineering-frontend-developer.md')??agents[0])}/><SweetFeatures/><MissionStudio/><SweetWorkflow/><SweetPrivacy/><SweetFAQ/><SweetClosing/></main>
  <SweetFooter/>
  {agent&&<AgentDialog key={agent.id} agent={agent} onClose={()=>setAgent(null)}/>}
 </>
}
