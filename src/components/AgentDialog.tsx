import { useEffect, useRef, useState } from 'react'
import type { Agent } from '../data/agents'

const tools=['Claude Code','Cursor','Codex'] as const
type Tool=typeof tools[number]
export function AgentDialog({agent,onClose}:{agent:Agent;onClose:()=>void}){
 const ref=useRef<HTMLDialogElement>(null)
 const [selected,setSelected]=useState<Tool[]>([])
 const [feedback,setFeedback]=useState('This preview does not write files or install agents.')
 useEffect(()=>{
   const element=ref.current
   const previous=document.activeElement instanceof HTMLElement?document.activeElement:null
   if(element&&!element.open)element.showModal()
   return ()=>{if(element?.open)element.close();previous?.focus()}
 },[])
 return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={event=>{event.preventDefault();onClose()}} onClick={event=>{if(event.target!==event.currentTarget)return;const r=event.currentTarget.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)onClose()}}>
   <div className="dialogtop"><span className="chip">Interactive illustration</span><button className="close" onClick={onClose} aria-label="Close dialog">×</button></div>
   <h3 id="dialog-title">{agent.name}</h3><p>{agent.description}</p>
   <div className="dialogtools">{tools.map(tool=><label key={tool}><input type="checkbox" checked={selected.includes(tool)} onChange={event=>{setSelected(old=>event.target.checked?[...old,tool]:old.filter(value=>value!==tool));setFeedback('Select targets to preview. No files changed.')}} /> {tool}</label>)}</div>
   <button className="button primary" onClick={()=>setFeedback(selected.length?'Preview: '+agent.name+' → '+selected.join(', ')+'. No files changed.':'Choose at least one tool to preview.')}>Preview selected targets</button><p className="demo-feedback" role="status">{feedback}</p>
 </dialog>
}
