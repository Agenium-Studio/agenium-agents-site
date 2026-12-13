import { useState } from 'react'
import { mascotFor } from '../data/mascots'

type Props = {agentId:string; large?:boolean; fallbackIcon?:string; category?:string}

export function AgentMascot({agentId,large=false,fallbackIcon,category}:Props){
 const filename=mascotFor(agentId)
 const [failed,setFailed]=useState(false)
 const hasArt=Boolean(filename)&&!failed
 if(!hasArt&&!fallbackIcon)return null
 return <div className={`agent-mascot${large?' agent-mascot-large':''}${hasArt?' agent-mascot-art':' agent-mascot-placeholder'}`} aria-hidden="true">
   {hasArt?<img src={import.meta.env.BASE_URL+'mascots/'+filename} width={320} height={300} alt="" loading={large?'eager':'lazy'} decoding="async" onError={()=>setFailed(true)}/>:
   <div className="mascot-placeholder-content">
     <div className="mascot-orbit"><span className="mascot-placeholder-icon">{fallbackIcon}</span></div>
     <span className="mascot-placeholder-label">{category}</span>
     <span className="mascot-placeholder-note">Specialist profile</span>
   </div>}
 </div>
}
