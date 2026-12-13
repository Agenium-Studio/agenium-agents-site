import { useState } from 'react'
import { mascotFor } from '../data/mascots'

export function AgentMascot({agentId,large=false}:{agentId:string;large?:boolean}){
 const filename=mascotFor(agentId)
 const [failed,setFailed]=useState(false)
 if(!filename||failed)return null
 return <div className={large?'agent-mascot agent-mascot-large':'agent-mascot'} aria-hidden="true">
   <img src={import.meta.env.BASE_URL+'mascots/'+filename} width={320} height={300} alt="" loading={large?'eager':'lazy'} decoding="async" onError={()=>setFailed(true)}/>
 </div>
}
